// Resume Download Script

function generateDocFile() {
    console.log('generateDocFile called');
    
    try {
        // Get resume content
        const resumeContainer = document.querySelector('.resume-container');
        if (!resumeContainer) {
            alert('Error: Resume container not found');
            return;
        }
        
        const resumeContent = resumeContainer.cloneNode(true);
        
        // Remove footer buttons
        const footer = resumeContent.querySelector('.resume-footer');
        if (footer) footer.remove();

        // Get CSS content
        let cssContent = '';
        const styleSheets = document.styleSheets;
        for (let i = 0; i < styleSheets.length; i++) {
            try {
                const rules = styleSheets[i].cssRules || styleSheets[i].rules;
                if (rules) {
                    for (let j = 0; j < rules.length; j++) {
                        cssContent += rules[j].cssText + '\n';
                    }
                }
            } catch (e) {
                console.log('Could not read stylesheet:', e);
            }
        }

        // Create HTML for Word document
        const htmlContent = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Siva Sundar Srisailapu - Resume</title>
    <style>
        ${cssContent}
    </style>
</head>
<body>
    ${resumeContent.innerHTML}
</body>
</html>`;

        console.log('Creating blob...');
        
        // Create blob and download
        const blob = new Blob(['\ufeff', htmlContent], { 
            type: 'application/msword' 
        });
        
        console.log('Blob created, size:', blob.size);
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Siva_Sundar_Resume.doc';
        a.style.display = 'none';
        
        document.body.appendChild(a);
        console.log('Triggering download...');
        a.click();
        
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            console.log('✅ Download triggered successfully');
        }, 100);
        
    } catch (error) {
        console.error('Error generating DOC file:', error);
        alert('Error downloading file: ' + error.message);
    }
}
