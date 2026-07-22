// import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import styles from "./PhotoUpload.module.css";

// export default function PhotoUpload() {
//   const [files, setFiles] = useState([]);
//   const [photos, setPhotos] = useState([]);
//   const [uploading, setUploading] = useState(false);
//   const [lightbox, setLightbox] = useState(null);
//   const [toast, setToast] = useState(false);
//   const [dragOver, setDragOver] = useState(false);
//   const [galleryOpen, setGalleryOpen] = useState(false);
//   const inputRef = useRef();

//   const loadPhotos = async () => {
//     try {
//       const res = await axios.get("/api/photos");
//       setPhotos(res.data);
//     } catch (e) {
//       console.error("Грешка при вчитување фотографии", e);
//     }
//   };

//   useEffect(() => {
//     loadPhotos();
//   }, []);

//   useEffect(() => {
//     const handleKey = (e) => {
//       if (e.key === "Escape") {
//         setGalleryOpen(false);
//         setLightbox(null);
//       }
//     };
//     window.addEventListener("keydown", handleKey);
//     return () => window.removeEventListener("keydown", handleKey);
//   }, []);

//   const handleChange = (e) => setFiles(Array.from(e.target.files));

//   const handleDrop = (e) => {
//     e.preventDefault();
//     setDragOver(false);
//     const dropped = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
//     setFiles(dropped);
//   };

//   const uploadPhotos = async () => {
//     if (!files.length) return;
//     setUploading(true);
//     const formData = new FormData();
//     for (const file of files) formData.append("photos", file);
//     try {
//       await axios.post("/api/photos", formData);
//       setFiles([]);
//       if (inputRef.current) inputRef.current.value = "";
//       showToast("Фотографиите се успешно додадени ❤️");
//       loadPhotos();
//     } catch {
//       showToast("Грешка при испраќање. Обидете се повторно.");
//     } finally {
//       setUploading(false);
//     }
//   };

//   const downloadPhoto = async (url, index, e) => {
//     e.stopPropagation();
//     try {
//       const res = await fetch(url);
//       const blob = await res.blob();
//       const objectUrl = URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = objectUrl;
//       a.download = `svadba-foto-${index + 1}.jpg`;
//       document.body.appendChild(a);
//       a.click();
//       document.body.removeChild(a);
//       URL.revokeObjectURL(objectUrl);
//     } catch {
//       showToast("Грешка при преземање на фотографијата.");
//     }
//   };

//   const showToast = (msg) => {
//     setToast(msg);
//     setTimeout(() => setToast(false), 3200);
//   };

//   return (
//     <>
//       <div className={styles.section}>
//         <a href="/" className={styles.backLink}>← Назад кон покана</a>
//         <div className={styles.divider} />
//         <span className={styles.icon}>📸</span>
//         <h2 className={styles.title}>Споделете фотографии од нашата свадба</h2>
//         <p className={styles.subtitle}>Вашите спомени се нашиот подарок</p>

//         <div className={styles.uploadCard}>
//           <div
//             className={`${styles.dropZone} ${dragOver ? styles.dropZoneActive : ""}`}
//             onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
//             onDragLeave={() => setDragOver(false)}
//             onDrop={handleDrop}
//             onClick={() => inputRef.current?.click()}
//           >
//             <input
//               ref={inputRef}
//               type="file"
//               multiple
//               accept="image/*"
//               className={styles.hiddenInput}
//               onChange={handleChange}
//               onClick={(e) => e.stopPropagation()}
//             />
//             <span className={styles.dropIcon}>🌿</span>
//             <p className={styles.dropText}>Влечете фотографии овде</p>
//             <p className={styles.dropHint}>или кликнете за да изберете</p>
//           </div>

//           {files.length > 0 && (
//             <p className={styles.selectedFiles}>
//               {files.length === 1 ? "1 фотографија избрана" : `${files.length} фотографии избрани`}
//             </p>
//           )}

//           <button
//             className={styles.uploadBtn}
//             onClick={uploadPhotos}
//             disabled={uploading || files.length === 0}
//           >
//             {uploading ? (
//               <><span className={styles.spinner} /> Се испраќа...</>
//             ) : (
//               <>📷 Испрати фотографии</>
//             )}
//           </button>
//         </div>

//         <div className={styles.divider} />
//         <button
//           className={styles.galleryTriggerBtn}
//           onClick={() => { loadPhotos(); setGalleryOpen(true); }}
//         >
//           🖼 Погледни ја галеријата
//           {photos.length > 0 && <span className={styles.photoBadge}>{photos.length}</span>}
//         </button>
//       </div>

//       {galleryOpen && (
//         <div className={styles.galleryModal} onClick={() => setGalleryOpen(false)}>
//           <div className={styles.galleryModalInner} onClick={(e) => e.stopPropagation()}>
//             <div className={styles.modalHeader}>
//               <div>
//                 <h3 className={styles.modalTitle}>Галерија со фотографии</h3>
//                 <p className={styles.modalSubtitle}>
//                   {photos.length} {photos.length === 1 ? "фотографија" : "фотографии"}
//                 </p>
//               </div>
//               <button className={styles.modalClose} onClick={() => setGalleryOpen(false)}>✕</button>
//             </div>

//             <div className={styles.modalDivider} />

//             {photos.length === 0 ? (
//               <p className={styles.emptyState}>Сè уште нема фотографии. Бидете први! 🌿</p>
//             ) : (
//               <div className={styles.grid}>
//                 {photos.map((photo, i) => (
//                   <div
//                     className={styles.gridItem}
//                     key={i}
//                     onClick={() => setLightbox({ url: photo.url, index: i })}
//                   >
//                     <img src={photo.url} alt={`свадба ${i + 1}`} loading="lazy" />
//                     <div className={styles.gridOverlay} />
//                     <button
//                       className={styles.downloadBtn}
//                       onClick={(e) => downloadPhoto(photo.url, i, e)}
//                       title="Преземи фотографија"
//                     >
//                       ↓
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       )}

//       {lightbox && (
//         <div className={styles.lightbox} onClick={() => setLightbox(null)}>
//           <button className={styles.lightboxClose} onClick={() => setLightbox(null)}>✕</button>
//           <button
//             className={styles.lightboxDownload}
//             onClick={(e) => downloadPhoto(lightbox.url, lightbox.index, e)}
//             title="Преземи фотографија"
//           >
//             ↓ Преземи
//           </button>
//           <img src={lightbox.url} alt="преглед" onClick={(e) => e.stopPropagation()} />
//         </div>
//       )}

//       <div className={`${styles.toast} ${toast ? styles.toastVisible : ""}`}>{toast}</div>
//     </>
//   );
// }