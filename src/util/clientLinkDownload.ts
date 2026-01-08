export const clientLinkDownload = ({
	file,
	filename,
}: {
	file: File;
	filename: string;
}) => {
	// Other browsers
	// Create a link pointing to the ObjectURL containing the blob
	const blobURL = window.URL.createObjectURL(file);
	const temporaryLink = document.createElement('a');
	temporaryLink.style.display = 'none';
	temporaryLink.href = blobURL;
	temporaryLink.setAttribute('download', filename);
	// Safari thinks _blank anchor are pop ups. We only want to set _blank
	// target if the browser does not support the HTML5 download attribute.
	// This allows you to download files in desktop safari if pop up blocking
	// is enabled.
	if (temporaryLink.download === undefined) {
		temporaryLink.setAttribute('target', '_blank');
	}
	document.body.append(temporaryLink);
	temporaryLink.click();
	temporaryLink.remove();

	setTimeout(() => {
		// For Firefox it is necessary to delay revoking the ObjectURL
		window.URL.revokeObjectURL(blobURL);
	}, 100);
};
