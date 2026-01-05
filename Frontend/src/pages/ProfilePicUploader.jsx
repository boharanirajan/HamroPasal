import { useState } from "react";
import ImageToBase64 from "../helpers/ImageTobase64";
import Summaryapi from "../common";
import { useDispatch } from "react-redux";
import { setUserDetails } from "../Store/userSlice";

const ProfilePicUploader = ({ onClose = () => {} }) => {
  const [preview, setPreview] = useState("");
  const dispatch = useDispatch();

  const handleUploadPic = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageBase64 = await ImageToBase64(file);
      setPreview(imageBase64);

      const res = await fetch(Summaryapi.updateProfile.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ profilePic: imageBase64 }),
      });

      const result = await res.json();
      if (!result.error) {
        alert("Profile picture updated!");
        dispatch(setUserDetails({ profilePic: result.data }));
        onClose(); // Close modal
      } else {
        alert("Upload failed: " + result.message);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-[90%] max-w-sm">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Update Profile Picture</h2>

        <div className="flex flex-col items-center gap-4">
          <div className="w-32 h-32 rounded-full overflow-hidden border border-gray-300">
            <img
              src={preview || "/default-profile.png"}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>

          <input
            type="file"
            accept="image/*"
            onChange={handleUploadPic}
            className="block w-full text-sm text-gray-600"
          />

          <button
            onClick={onClose}
            className="mt-2 text-sm text-blue-600 hover:underline"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePicUploader;
