export default function Loading() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#fbf9f5] px-5">
      <div className="w-10 h-10 rounded-full border-2 border-[#c5a880] border-t-[#121517] animate-spin mb-4" />
      <p className="label-caps text-[#725b38]">Preparing Expedition Dossier...</p>
    </div>
  );
}
