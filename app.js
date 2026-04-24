const input = document.getElementById('markdown-input');
const output = document.getElementById('preview-output');

// Short Logic: When user types, update the output
input.addEventListener('input', () => {
    const rawText = input.value;
    
    // Basic Markdown Logic for Students
    let html = rawText
        .replace(/^# (.*$)/gim, '<h1>$1</h1>') // Headers
        .replace(/^## (.*$)/gim, '<h2>$1</h2>') // Subheaders
        .replace(/\*\*(.*)\*\*/gim, '<b>$1</b>') // Bold
        .replace(/\n/gim, '<br>'); // Line breaks

    output.innerHTML = html;
});

// Initial Text
input.value = "# Welcome to SaaS\n## Try typing **bold** here...";
input.dispatchEvent(new Event('input'));
