export default function PaymentStatus() {
  return (
    <p
      role="status"
      className="inline-flex w-max items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800"
    >
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-500 opacity-75" />
        <span className="relative inline-flex size-2.5 rounded-full bg-amber-600" />
      </span>
      Aguardando pagamento
    </p>
  );
}
