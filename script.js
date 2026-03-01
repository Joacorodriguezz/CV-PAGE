document.addEventListener('DOMContentLoaded', () => {
    const downloadBtn = document.getElementById('downloadBtn');
    const cvContent = document.getElementById('cv-content');

    downloadBtn.addEventListener('click', () => {
        // Options for html2pdf
        const opt = {
            margin: 0, // Use zero margin so the A4 design translates precisely
            filename: 'CV_Joaquin_Eduardo_Rodriguez.pdf',
            image: { type: 'jpeg', quality: 1 },
            html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
            pagebreak: { mode: ['avoid-all'] } // Prevent cutting elements across pages
        };

        // Add a class temporarily to remove CSS box-shadow and center margins
        // so it looks perfect in the PDF.
        cvContent.style.boxShadow = 'none';
        cvContent.style.margin = '0';
        cvContent.style.width = '210mm';
        cvContent.style.maxWidth = '100%';

        // Generate PDF
        html2pdf()
            .set(opt)
            .from(cvContent)
            .save()
            .then(() => {
                // Restore styling
                cvContent.style.boxShadow = '';
                cvContent.style.margin = '';
                cvContent.style.width = '';
                cvContent.style.maxWidth = '';
            })
            .catch(err => console.error("Error generating PDF:", err));
    });
});
