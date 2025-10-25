import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

// Export chart as JPEG
export async function exportChartAsJPEG(elementId = 'chart-container') {
  try {
    const element = document.getElementById(elementId)
    if (!element) {
      alert('Chart not found')
      return
    }

    const canvas = await html2canvas(element, {
      backgroundColor: '#111827', // Dark background
      scale: 2 // Higher quality
    })

    const timestamp = new Date().toISOString().split('T')[0]
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `job-tracker-chart-${timestamp}.jpg`
      link.click()
      URL.revokeObjectURL(url)
    }, 'image/jpeg', 0.95)
  } catch (error) {
    console.error('Error exporting chart as JPEG:', error)
    alert('Failed to export chart')
  }
}

// Export chart as PNG
export async function exportChartAsPNG(elementId = 'chart-container') {
  try {
    const element = document.getElementById(elementId)
    if (!element) {
      alert('Chart not found')
      return
    }

    const canvas = await html2canvas(element, {
      backgroundColor: '#111827', // Dark background
      scale: 2 // Higher quality
    })

    const timestamp = new Date().toISOString().split('T')[0]
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `job-tracker-chart-${timestamp}.png`
      link.click()
      URL.revokeObjectURL(url)
    }, 'image/png')
  } catch (error) {
    console.error('Error exporting chart as PNG:', error)
    alert('Failed to export chart')
  }
}

// Export chart as PDF
export async function exportChartAsPDF(elementId = 'chart-container') {
  try {
    const element = document.getElementById(elementId)
    if (!element) {
      alert('Chart not found')
      return
    }

    const canvas = await html2canvas(element, {
      backgroundColor: '#111827', // Dark background
      scale: 2 // Higher quality
    })

    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({
      orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
      unit: 'px',
      format: [canvas.width, canvas.height]
    })

    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height)
    
    const timestamp = new Date().toISOString().split('T')[0]
    pdf.save(`job-tracker-chart-${timestamp}.pdf`)
  } catch (error) {
    console.error('Error exporting chart as PDF:', error)
    alert('Failed to export chart')
  }
}
