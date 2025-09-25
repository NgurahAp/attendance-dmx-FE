export default function useBase64ToFile() {
  const base64ToFile = (
    base64Data,
    filename = "attendance_photo.png",
    contentType = "image/png"
  ) => {
    try {
      const base64String = base64Data.includes(",")
        ? base64Data.split(",")[1]
        : base64Data;

      const byteCharacters = atob(base64String);
      const byteNumbers = new Array(byteCharacters.length);

      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);
      return new File([byteArray], filename, { type: contentType });
    } catch (error) {
      console.error("Error converting base64 to file:", error);
      return null;
    }
  };

  return { base64ToFile };
}
