const panels = document.querySelectorAll('.panel');

panels.forEach(panelParameter => {        //outer loop
    panelParameter.addEventListener("click", () => {
        // Remove "active" from everyone first
        panels.forEach(panelParameter => {           //inner loop
            panelParameter.classList.remove('active');
        });
        // Add "active" ONLY to the one clicked
        panelParameter.classList.add('active');
    });
});