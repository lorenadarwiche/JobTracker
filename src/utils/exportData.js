// Export data as CSV
export function exportToCSV(data, filename = 'export.csv') {
  if (!data || data.length === 0) {
    alert('No data to export')
    return
  }

  // Get headers from first object
  const headers = Object.keys(data[0])
  
  // Create CSV content
  const csvContent = [
    headers.join(','), // Header row
    ...data.map(row => 
      headers.map(header => {
        const value = row[header]
        // Escape commas and quotes in values
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`
        }
        return value
      }).join(',')
    )
  ].join('\n')

  // Create and download file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  
  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Export data as XLSX (using a simple approach without external libraries)
export function exportToXLSX(data, filename = 'export.xlsx') {
  if (!data || data.length === 0) {
    alert('No data to export')
    return
  }

  // Get headers
  const headers = Object.keys(data[0])
  
  // Create XML content for Excel
  let xmlContent = '<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?>'
  xmlContent += '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" '
  xmlContent += 'xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">'
  xmlContent += '<Worksheet ss:Name="Sheet1"><Table>'
  
  // Add header row
  xmlContent += '<Row>'
  headers.forEach(header => {
    xmlContent += `<Cell><Data ss:Type="String">${header}</Data></Cell>`
  })
  xmlContent += '</Row>'
  
  // Add data rows
  data.forEach(row => {
    xmlContent += '<Row>'
    headers.forEach(header => {
      const value = row[header] || ''
      const type = typeof value === 'number' ? 'Number' : 'String'
      xmlContent += `<Cell><Data ss:Type="${type}">${value}</Data></Cell>`
    })
    xmlContent += '</Row>'
  })
  
  xmlContent += '</Table></Worksheet></Workbook>'
  
  // Create and download file
  const blob = new Blob([xmlContent], { type: 'application/vnd.ms-excel' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  
  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
