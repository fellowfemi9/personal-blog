export default function SavedNote({ canSave }: { canSave: boolean }) {
  return (
    <p className="mt-4 text-xs text-gray-500 print:hidden">
      {canSave ? "💾 Saved on this device" : "Progress can't be saved in this browser, but you can still play."}
    </p>
  );
}
