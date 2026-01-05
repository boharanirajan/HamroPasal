const ImageToBase64 = async (image) => {
  const reader = new FileReader();
  reader.readAsDataURL(image);
 // Wrap FileReader events inside a Promise
  const data = await new Promise((resolve, reject) => {
    // When file reading is successful, return Base64 result
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });

  return data;
};

export default ImageToBase64;
