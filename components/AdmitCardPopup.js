// "use client";
// import { useEffect, useState } from "react";

// export default function AdmitCardPopup() {
//   const [showPopup, setShowPopup] = useState(true);
//   const [admitCard, setAdmitCard] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const officialAdmitCardUrl = "https://example.com/admit-card"; 
//   // 🔴 Replace with your official website link

//   useEffect(() => {
//     fetch("/api/admit-card")
//       .then((res) => res.json())
//       .then((data) => {
//         setAdmitCard(data);
//         setLoading(false);
//       })
//       .catch(() => setLoading(false));
//   }, []);

//   const handleUpload = async (e) => {
//     e.preventDefault();
//     const file = e.target.file.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("file", file);

//     await fetch("/api/admit-card", {
//       method: "POST",
//       body: formData,
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         alert("Admit Card Uploaded!");
//         setAdmitCard({ uploaded: true, fileUrl: data.fileUrl });
//       });
//   };

//   if (!showPopup) return null;

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm bg-opacity-50 z-50">
//       <div className="bg-white rounded-lg p-6 shadow-lg w-96 text-center relative">
//         <button
//           className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
//           onClick={() => setShowPopup(false)}
//         >
//           ✖
//         </button>

//         <h2 className="text-xl font-semibold mb-4">Admit Card</h2>

//         {loading ? (
//           <p>Loading...</p>
//         ) : admitCard?.uploaded ? (
//           <a
//             href={admitCard.fileUrl}
//             download
//             className="bg-green-500 text-white px-4 py-2 rounded"
//           >
//             Download Admit Card
//           </a>
//         ) : (
//           <div>
//             <p className="text-red-500 mb-3">Admit Card not yet uploaded.</p>

//             {/* Upload option */}
//             <form onSubmit={handleUpload}>
//               <input type="file" name="file" required />
//               <button
//                 type="submit"
//                 className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
//               >
//                 Upload
//               </button>
//             </form>

//             {/* Always show link to official site */}
//             <div className="mt-4">
//               <a
//                 href={officialAdmitCardUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-blue-600 underline"
//               >
//                 Download from Official Website
//               </a>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
