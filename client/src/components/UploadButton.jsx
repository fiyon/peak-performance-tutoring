import { FiUpload } from "react-icons/fi";

const UploadButton = () => {
  return (
    <label className="
      flex items-center justify-center gap-2 
      bg-teal-500 text-white 
      px-4 py-2 rounded-lg 
      font-medium 
      shadow-md 
      hover:bg-teal-600 
      hover:shadow-lg 
      transition 
      duration-200 
      cursor-pointer
      w-full
      text-center
    ">
      <FiUpload className="w-5 h-5" />
      Upload Image
      <input
        type="file"
        className="hidden"
        accept="image/*"
      />
    </label>
  );
};

export default UploadButton;
