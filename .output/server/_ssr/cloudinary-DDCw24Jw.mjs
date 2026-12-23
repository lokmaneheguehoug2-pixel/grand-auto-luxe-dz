// node_modules/.nitro/vite/services/ssr/assets/cloudinary-DDCw24Jw.js
var CLOUD_NAME = "kovqew6t";
var UPLOAD_PRESET = void 0;
var IMAGE_ENDPOINT = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;
var VIDEO_ENDPOINT = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/video/upload`;
function uploadFile(file, endpoint, onProgress) {
	const formData = new FormData();
	formData.append("file", file);
	formData.append("upload_preset", UPLOAD_PRESET);
	return new Promise((resolve, reject) => {
		const xhr = new XMLHttpRequest();
		xhr.upload.addEventListener("progress", (e) => {
			if (e.lengthComputable && onProgress) onProgress(Math.round(e.loaded / e.total * 100));
		});
		xhr.addEventListener("load", () => {
			if (xhr.status >= 200 && xhr.status < 300) try {
				resolve(JSON.parse(xhr.responseText).secure_url);
			} catch {
				console.error("[Cloudinary] Failed to parse response:", xhr.responseText);
				reject(/* @__PURE__ */ new Error("Failed to parse upload response"));
			}
			else {
				console.error("[Cloudinary] Upload failed:", xhr.status, xhr.responseText);
				reject(/* @__PURE__ */ new Error(`Upload failed: ${xhr.status} - ${xhr.responseText}`));
			}
		});
		xhr.addEventListener("error", () => {
			console.error("[Cloudinary] Network error during upload. Status:", xhr.status);
			reject(/* @__PURE__ */ new Error(`Network error during upload (status: ${xhr.status})`));
		});
		xhr.addEventListener("abort", () => reject(/* @__PURE__ */ new Error("Upload aborted")));
		xhr.open("POST", endpoint);
		xhr.send(formData);
	});
}
async function uploadImageToCloudinary(file, onProgress) {
	return uploadFile(file, IMAGE_ENDPOINT, onProgress);
}
async function uploadImagesToCloudinary(files, onProgress) {
	const urls = [];
	for (let i = 0; i < files.length; i++) {
		const url = await uploadImageToCloudinary(files[i], (p) => onProgress?.(i + 1, files.length, p));
		urls.push(url);
	}
	return urls;
}
async function uploadVideoToCloudinary(file, onProgress) {
	return uploadFile(file, VIDEO_ENDPOINT, onProgress);
}
export { uploadImagesToCloudinary as n, uploadVideoToCloudinary as r, uploadImageToCloudinary as t };
