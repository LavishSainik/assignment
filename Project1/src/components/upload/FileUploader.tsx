type Props = {
  onFileSelect: (file: File) => void;
};

export default function FileUploader({ onFileSelect }: Props) {
  return (
    <input
      type="file"
      accept=".csv"
      onChange={(e) => {
        if (e.target.files?.[0]) {
          onFileSelect(e.target.files[0]);
        }
      }}
      className="block w-full text-sm text-gray-600
                 file:mr-4 file:py-2 file:px-4
                 file:rounded file:border-0
                 file:bg-blue-600 file:text-white
                 hover:file:bg-blue-700"
    />
  );
}
