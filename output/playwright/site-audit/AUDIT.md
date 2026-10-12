# LeatherForge 整站审核

审核日期：2026-07-27  
审核环境：桌面端 1440×1000、移动端 390×844、本地 Next.js 开发环境  
覆盖范围：首页、商品发现、搜索、商品详情、购物车、三步结账、账户入口、Learn、About、FAQ、SEO、商品数据与关键前端逻辑。

## 总结

视觉架构符合预期：品牌色、字体、真实皮具场景图、首页叙事、购物车抽屉和移动端首屏都已经形成一致的品牌体验。

但当前仍是“完成度较高的前端演示站”，不具备直接上线收款条件。主要原因不是页面数量，而是商品促销与评论数据包含程序生成内容、结账无验证、支付与登录仍为模拟逻辑，并且页面正在展示尚未真实接入的支付与安全承诺。

## P0：上线前必须解决

### 1. 结账可以空数据进入下单确认

- 收货地址、邮箱、银行卡信息全部为空时，仍可从 Shipping 进入 Payment，再进入 Review。
- Review 页面显示空地址 `, ,`，同时激活 `Place Order`。
- `handleNext` 只增加步骤，没有表单校验；最终直接写入本地订单。
- 卡号、有效期和 CVV 都是普通文本框，没有格式、长度、Luhn、过期时间或错误反馈。

证据：

- `05-checkout-shipping.png`
- `06-checkout-payment-empty.png`
- `07-checkout-review-empty.png`
- `src/app/checkout/page.tsx:93`

### 2. 支付、登录、订单仍是模拟逻辑，却在页面上承诺真实安全能力

- 登录接受任意非空邮箱和密码，写入固定 `mock-token`。
- 订单与地址保存在 localStorage，不是后端账户数据。
- 支付方式按钮不会调用 Stripe、PayPal、Apple Pay 或 Google Pay。
- 页面显示 “Your payment information is encrypted and secure”，FAQ 还声明 PCI-DSS 处理器，但当前代码没有支付处理器。
- FAQ 宣称支持 Shop Pay，但结账页面和支付标识中都没有 Shop Pay。

证据：

- `08-login.png`
- `src/app/login/page.tsx:19`
- `src/app/checkout/page.tsx:199`
- `src/app/checkout/page.tsx:229`

### 3. 商品信任数据存在程序生成内容

164 个商品的名称、主图与现价来自商品卡片，但以下展示字段不是同一商品来源中的真实数据：

- 136 个商品的划线价统一由 `现价 × 1.3` 生成，因此全部显示 `-23%`。
- 164 个 reviewCount 由商品名 hash 生成。
- “Best Seller” 标签由 hash 条件生成。
- features 与 specs 从分类模板分配，可能与具体商品不符。
- 示例工具套装详情页展示 “Premium veg-tan leather”“Gift Box”“2-4 hours”等不匹配信息。

这会形成价格促销、评价和商品描述层面的信任及合规风险。

证据：

- `02-shop.png`
- `03-product.png`
- `scraper/build_matched_products.py:165`
- `scraper/build_matched_products.py:177`
- `scraper/build_matched_products.py:180`

## P1：高优先级体验与业务问题

### 4. “All Products” 默认只展示 115/164 个商品

- 商品列表默认价格上限是 `$200`。
- 数据中有 49 个商品价格高于 `$200`，因此访问 All Products 时被静默排除。
- 页面仍命名为 All Products，并显示 115 products available，用户无法知道还有 49 个商品。

证据：

- `02-shop.png`
- `src/components/product/ProductGrid.tsx:23`

### 5. 税额在地址未知时按 Colorado 预先计算

- 结账未填写州信息时已经显示 `$5.10` 税额。
- `calculateTax` 默认使用 Colorado 2.9%，结账调用时没有传入收货州。
- 这会让绝大多数地区的预计总价不准确。

证据：

- `05-checkout-shipping.png`
- `src/lib/utils/cn.ts:21`

### 6. 移动端结账步骤条横向溢出

- 390px 视口下，Shipping 左侧圆点被裁切，Review 文本被裁切。
- 页面产生横向滚动条。

证据：

- `14-checkout-mobile.png`
- `src/app/checkout/page.tsx:135`

### 7. 搜索栏状态跨页面保留并遮挡内容

- 在 Shop 打开搜索后进入商品详情、购物车和结账，搜索栏持续打开。
- 固定 Header 变高，但主内容仍只保留原有顶部间距，Checkout 标题被遮挡。

证据：

- `03-product.png`
- `05-checkout-shipping.png`
- `src/lib/store/uiStore.ts:14`

### 8. 商品卡片存在嵌套交互控件

- 整张 ProductCard 是 Link，但内部又放置 Add to cart button。
- 这是无效的交互嵌套，对键盘、读屏器和点击行为都不稳定。
- 移动端两列卡片中，价格、划线价和购物袋按钮空间不足，出现拥挤与接近重叠。

证据：

- `13-shop-mobile-accepted.png`
- `src/components/product/ProductCard.tsx:81`

## P2：SEO、无障碍与内容完整性

### 9. SEO 元数据覆盖不足

- 25 个 page.tsx 中只有 7 个具有独立 metadata 或 generateMetadata。
- 11 个已进入 sitemap 的重要页面复用首页标题。
- 164 个商品页面标题全部出现 `| LeatherForge | LeatherForge` 重复品牌后缀。
- sitemap 有 181 个 URL，其中 180 个先 308 跳转到尾斜杠版本。

### 10. 表单与动效无障碍不足

- Checkout 和账户地址表单主要依赖 placeholder，没有持久可见的 label。
- 商品详情数量加减按钮没有可访问名称。
- 全站大量使用 Framer Motion，但没有 `prefers-reduced-motion` / `motion-reduce` 适配。
- 首页 H1 和副文案的无障碍文本存在单词粘连，例如 `HandmadeLeather`、`AccessoriesFor`。
- PaymentIcons 的 “Accepted payments” 固定使用浅色文字，在白色结账卡片上几乎不可见。

证据：

- `06-checkout-payment-empty.png`
- `src/app/checkout/page.tsx:177`
- `src/components/layout/PaymentIcons.tsx:21`

### 11. Newsletter 没有提交逻辑

- Footer 表单没有 action、onSubmit、API 调用、成功状态或错误状态。
- 当前点击 Subscribe 只会触发默认页面提交行为。
- Footer 的 Beginner Guide、Tutorials、Projects 三个不同入口都指向同一个 `/learn` 页面。

证据：

- `src/components/layout/Footer.tsx:15`
- `src/components/layout/Footer.tsx:57`

### 12. FAQ 与品牌承诺需要逐条真实性复核

- 支持电话为 `+1 (303) 555-0123`，明显是占位号码。
- FAQ 宣称订单邮件、追踪、取消、国际运输、Express/Overnight、批发、PCI-DSS、Shop Pay、Community 上传等能力，当前前端没有对应真实服务。
- “See our full Return & Refund Policy” 只是文本，不是链接。
- Footer 显示 `LeatherForge LLC. Colorado, USA`，上线前应核实实际公司与联系信息。

证据：

- `11-faq.png`

## 分步骤健康度

1. 首页：良好。真实场景图、品牌层级和 CTA 清晰；需移除无法证明的 “Trusted by thousands”。
2. 商品发现：需重大修正。默认遗漏 49 个商品，促销与评论信任数据不真实。
3. 商品详情：高风险。视觉结构可用，但名称过长，描述截断，features/specs 与商品不匹配。
4. 购物车：视觉良好。抽屉信息、数量与结账 CTA 清晰。
5. 结账：上线阻断。缺少校验、真实支付、正确税额和移动端适配。
6. 账户：上线阻断。登录、注册、订单、地址均为本地模拟状态，找回密码为空链接。
7. Learn / About / FAQ / 政策：视觉一致，内容页可读；SEO 和业务承诺真实性需要复核。
8. 移动端：首页良好，商品卡片偏拥挤，结账步骤条存在横向溢出。

## 已验证的优点

- 首页和 Learn/About 使用真实场景图，已经摆脱 SVG 宣传占位感。
- 品牌色、衬线标题、圆角、阴影和按钮系统一致。
- 首页移动端首屏结构完整，双 CTA 可用。
- 购物车抽屉的视觉和交互层级清楚。
- 当前产品/营销图片最大文件约 148KB，静态资源体积控制良好。
- sitemap 中 181 个地址跟随尾斜杠跳转后均返回 200。
- `scraper/code_audit.py` 的结构性检查全部通过。

## 建议执行顺序

1. 停用程序生成的划线价、评论数、Best Seller、features/specs。
2. 将结账改为严格验证并接入真实支付处理器；未接入前隐藏支付与安全承诺。
3. 对接真实认证、订单、地址与邮件服务。
4. 修复 All Products 默认价格范围、税额逻辑、搜索栏跨路由状态和移动端步骤条。
5. 补齐页面 metadata、尾斜杠 sitemap、表单 label、减弱动效和焦点状态。
6. 逐条核实 FAQ、政策、公司、电话、邮箱、物流和退货承诺。
