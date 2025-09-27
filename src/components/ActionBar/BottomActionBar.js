import React, { useState } from 'react';
import { 
  FaDownload, 
  FaFilePdf, 
  FaFileExcel, 
  FaFileImage, 
  FaShare, 
  FaLink, 
  FaEnvelope, 
  FaPrint, 
  FaBookmark, 
  FaStar,
  FaCode,
  FaQrcode,
  FaCloud,
  FaTwitter,
  FaFacebook,
  FaLinkedin,
  FaWhatsapp
} from 'react-icons/fa';
import { MdShare, MdCloudDownload, MdBookmark } from 'react-icons/md';
import './BottomActionBar.css';

const BottomActionBar = ({ 
  selectedLocation, 
  mapData, 
  onExport, 
  onShare, 
  onBookmark,
  onPrint 
}) => {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [shareUrl, setShareUrl] = useState('');

  const exportOptions = [
    {
      id: 'pdf',
      label: 'PDF Report',
      icon: <FaFilePdf />,
      description: 'Comprehensive assessment report',
      format: 'pdf'
    },
    {
      id: 'excel',
      label: 'Excel Data',
      icon: <FaFileExcel />,
      description: 'Raw data in spreadsheet format',
      format: 'xlsx'
    },
    {
      id: 'csv',
      label: 'CSV Data',
      icon: <FaFileExcel />,
      description: 'Comma-separated values',
      format: 'csv'
    },
    {
      id: 'image-hd',
      label: 'High-Res Map',
      icon: <FaFileImage />,
      description: 'High resolution map image',
      format: 'png'
    },
    {
      id: 'image-print',
      label: 'Print-Ready',
      icon: <FaFileImage />,
      description: 'Print-optimized format',
      format: 'pdf'
    },
    {
      id: 'shapefile',
      label: 'GIS Shapefile',
      icon: <FaDownload />,
      description: 'Geographic data for GIS',
      format: 'zip'
    }
  ];

  const shareOptions = [
    {
      id: 'link',
      label: 'Copy Link',
      icon: <FaLink />,
      action: 'copy-link'
    },
    {
      id: 'email',
      label: 'Email',
      icon: <FaEnvelope />,
      action: 'email'
    },
    {
      id: 'qr',
      label: 'QR Code',
      icon: <FaQrcode />,
      action: 'qr-code'
    },
    {
      id: 'embed',
      label: 'Embed Code',
      icon: <FaCode />,
      action: 'embed'
    },
    {
      id: 'twitter',
      label: 'Twitter',
      icon: <FaTwitter />,
      action: 'social',
      color: '#1da1f2'
    },
    {
      id: 'facebook',
      label: 'Facebook',
      icon: <FaFacebook />,
      action: 'social',
      color: '#4267b2'
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      icon: <FaLinkedin />,
      action: 'social',
      color: '#0077b5'
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      icon: <FaWhatsapp />,
      action: 'social',
      color: '#25d366'
    }
  ];

  const cloudStorageOptions = [
    { id: 'google-drive', label: 'Google Drive', icon: '📁' },
    { id: 'dropbox', label: 'Dropbox', icon: '📦' },
    { id: 'onedrive', label: 'OneDrive', icon: '☁️' }
  ];

  const handleExport = async (option) => {
    setIsGeneratingReport(true);
    setShowExportMenu(false);
    
    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (onExport) {
        onExport(option);
      }
      
      // Create download link
      const blob = new Blob(['Sample data'], { type: 'application/octet-stream' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `groundwater-data-${selectedLocation?.name || 'export'}.${option.format}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const handleShare = async (option) => {
    setShowShareMenu(false);
    
    const currentUrl = window.location.href;
    const title = `Groundwater Data - ${selectedLocation?.name || 'INGRES Platform'}`;
    const description = `View groundwater assessment data for ${selectedLocation?.name || 'India'} on the INGRES platform.`;
    
    switch (option.action) {
      case 'copy-link':
        try {
          await navigator.clipboard.writeText(currentUrl);
          alert('Link copied to clipboard!');
        } catch (error) {
          // Fallback for older browsers
          const textArea = document.createElement('textarea');
          textArea.value = currentUrl;
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand('copy');
          document.body.removeChild(textArea);
          alert('Link copied to clipboard!');
        }
        break;
        
      case 'email':
        const emailSubject = encodeURIComponent(title);
        const emailBody = encodeURIComponent(`${description}\n\nView the data here: ${currentUrl}`);
        window.open(`mailto:?subject=${emailSubject}&body=${emailBody}`);
        break;
        
      case 'qr-code':
        // Generate QR code (would integrate with QR code library)
        alert('QR Code generation feature coming soon!');
        break;
        
      case 'embed':
        const embedCode = `<iframe src="${currentUrl}" width="800" height="600" frameborder="0"></iframe>`;
        try {
          await navigator.clipboard.writeText(embedCode);
          alert('Embed code copied to clipboard!');
        } catch (error) {
          prompt('Copy this embed code:', embedCode);
        }
        break;
        
      case 'social':
        let socialUrl = '';
        const encodedUrl = encodeURIComponent(currentUrl);
        const encodedTitle = encodeURIComponent(title);
        
        switch (option.id) {
          case 'twitter':
            socialUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
            break;
          case 'facebook':
            socialUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
            break;
          case 'linkedin':
            socialUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
            break;
          case 'whatsapp':
            socialUrl = `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`;
            break;
        }
        
        if (socialUrl) {
          window.open(socialUrl, '_blank', 'width=600,height=400');
        }
        break;
    }
    
    if (onShare) {
      onShare(option);
    }
  };

  const handlePrint = () => {
    if (onPrint) {
      onPrint();
    } else {
      window.print();
    }
  };

  const handleBookmark = () => {
    const currentUrl = window.location.href;
    const title = `Groundwater Data - ${selectedLocation?.name || 'INGRES Platform'}`;
    
    if (onBookmark) {
      onBookmark({ url: currentUrl, title });
    }
    
    // Try to add to browser bookmarks (limited browser support)
    if (window.external && window.external.AddFavorite) {
      window.external.AddFavorite(currentUrl, title);
    } else {
      alert('Please use Ctrl+D (Cmd+D on Mac) to bookmark this page.');
    }
  };

  const handleCloudSave = (option) => {
    alert(`Save to ${option.label} feature coming soon!`);
  };

  const generateShareableLink = () => {
    const params = new URLSearchParams({
      location: selectedLocation?.name || '',
      lat: selectedLocation?.coordinates?.[0] || '',
      lng: selectedLocation?.coordinates?.[1] || '',
      year: '2024',
      view: 'assessment'
    });
    
    return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
  };

  return (
    <div className="bottom-action-bar">
      <div className="action-bar-content">
        <div className="action-section">
          <div className="section-title">Export Options</div>
          <div className="action-buttons">
            <div className="action-dropdown">
              <button 
                className="action-btn primary"
                onClick={() => setShowExportMenu(!showExportMenu)}
                disabled={isGeneratingReport}
              >
                {isGeneratingReport ? (
                  <>
                    <div className="spinner"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <FaDownload />
                    Download
                  </>
                )}
              </button>
              
              {showExportMenu && (
                <div className="dropdown-menu export-menu">
                  <div className="menu-header">
                    <h4>Export Data</h4>
                    <p>Choose your preferred format</p>
                  </div>
                  <div className="menu-items">
                    {exportOptions.map(option => (
                      <button
                        key={option.id}
                        className="menu-item"
                        onClick={() => handleExport(option)}
                      >
                        <div className="item-icon">{option.icon}</div>
                        <div className="item-content">
                          <div className="item-label">{option.label}</div>
                          <div className="item-description">{option.description}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button className="action-btn" onClick={handlePrint}>
              <FaPrint />
              Print
            </button>
          </div>
        </div>

        <div className="action-section">
          <div className="section-title">Sharing Features</div>
          <div className="action-buttons">
            <div className="action-dropdown">
              <button 
                className="action-btn secondary"
                onClick={() => setShowShareMenu(!showShareMenu)}
              >
                <MdShare />
                Share
              </button>
              
              {showShareMenu && (
                <div className="dropdown-menu share-menu">
                  <div className="menu-header">
                    <h4>Share This View</h4>
                    <p>Share current map and data</p>
                  </div>
                  <div className="menu-items">
                    {shareOptions.map(option => (
                      <button
                        key={option.id}
                        className="menu-item"
                        onClick={() => handleShare(option)}
                        style={option.color ? { '--accent-color': option.color } : {}}
                      >
                        <div className="item-icon" style={{ color: option.color }}>
                          {option.icon}
                        </div>
                        <div className="item-content">
                          <div className="item-label">{option.label}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button className="action-btn" onClick={handleBookmark}>
              <MdBookmark />
              Bookmark
            </button>
          </div>
        </div>

        <div className="action-section">
          <div className="section-title">Cloud Storage</div>
          <div className="action-buttons">
            <div className="action-dropdown">
              <button className="action-btn outline">
                <FaCloud />
                Save to Cloud
              </button>
              
              <div className="dropdown-menu cloud-menu">
                <div className="menu-header">
                  <h4>Save to Cloud</h4>
                  <p>Store your data securely</p>
                </div>
                <div className="menu-items">
                  {cloudStorageOptions.map(option => (
                    <button
                      key={option.id}
                      className="menu-item"
                      onClick={() => handleCloudSave(option)}
                    >
                      <div className="item-icon">{option.icon}</div>
                      <div className="item-content">
                        <div className="item-label">{option.label}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="action-section">
          <div className="section-title">Quick Actions</div>
          <div className="action-buttons">
            <button className="action-btn icon-only" title="Add to Favorites">
              <FaStar />
            </button>
            <button className="action-btn icon-only" title="Create Dashboard">
              📊
            </button>
            <button className="action-btn icon-only" title="Subscribe to Updates">
              🔔
            </button>
          </div>
        </div>
      </div>

      {/* Current Selection Info */}
      <div className="selection-info">
        <div className="info-item">
          <span className="info-label">Selected:</span>
          <span className="info-value">{selectedLocation?.name || 'No selection'}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Data Points:</span>
          <span className="info-value">{mapData?.features?.length || 0}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Last Updated:</span>
          <span className="info-value">{new Date().toLocaleDateString()}</span>
        </div>
      </div>

      {/* Progress Indicator */}
      {isGeneratingReport && (
        <div className="progress-overlay">
          <div className="progress-content">
            <div className="progress-spinner"></div>
            <div className="progress-text">Generating your report...</div>
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BottomActionBar;
