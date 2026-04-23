import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

/**
 * Generates a PDF from a DOM element.
 * @param {string} elementId  — id of the element to capture
 * @param {string} filename   — output filename (without .pdf)
 */
export const generatePDF = async (elementId, filename = 'resume') => {
  const element = document.getElementById(elementId)
  if (!element) throw new Error(`Element #${elementId} not found`)

  // Temporarily force white background & full width
  const originalStyle = element.getAttribute('style') || ''
  element.style.background = '#ffffff'
  element.style.width      = '794px'  // A4 at 96dpi

  try {
    const canvas = await html2canvas(element, {
      scale:           2,          // retina quality
      useCORS:         true,
      logging:         false,
      backgroundColor: '#ffffff',
      windowWidth:     794,
    })

    const imgData  = canvas.toDataURL('image/png')
    const pdf      = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' })

    const pageW    = pdf.internal.pageSize.getWidth()   // 595.28 pt
    const pageH    = pdf.internal.pageSize.getHeight()  // 841.89 pt
    const imgW     = canvas.width
    const imgH     = canvas.height
    const ratio    = pageW / imgW
    const scaledH  = imgH * ratio
    const totalPgs = Math.ceil(scaledH / pageH)

    for (let pg = 0; pg < totalPgs; pg++) {
      if (pg > 0) pdf.addPage()
      pdf.addImage(imgData, 'PNG', 0, -pg * pageH, pageW, scaledH)
    }

    pdf.save(`${sanitiseFilename(filename)}.pdf`)
  } finally {
    element.setAttribute('style', originalStyle)
  }
}

const sanitiseFilename = (name) =>
  (name || 'resume')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'resume'
