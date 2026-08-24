import OrderDetailClient from './OrderDetailClient';

export function generateStaticParams() {
  return [{ id: 'placeholder' }];
}

export default function OrderPage({ params }: { params: { id: string } }) {
  return <OrderDetailClient orderId={params.id} />;
}
