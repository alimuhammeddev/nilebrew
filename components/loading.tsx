export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 h-[70vh]">
      <div className="animate-spin rounded-full h-14 w-14 border-4 border-t-[#763919] border-[#763919]/15" />
      <p className="text-sm text-[#241509]/50">Loading...</p>
    </div>
  );
}
