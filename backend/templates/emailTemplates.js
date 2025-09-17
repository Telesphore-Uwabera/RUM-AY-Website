// Email templates for registration notifications

export const getRegistrationEmailTemplate = (type, data) => {
  const { registration, event, user } = data;
  
  const baseStyles = `
    <style>
      .email-container { font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; }
      .header { background: #1e40af; color: white; padding: 20px; text-align: center; }
      .content { padding: 30px; background: #f8fafc; }
      .status-badge { display: inline-block; padding: 8px 16px; border-radius: 20px; font-weight: bold; text-transform: uppercase; }
      .status-pending { background: #fef3c7; color: #92400e; }
      .status-confirmed { background: #d1fae5; color: #065f46; }
      .status-cancelled { background: #fee2e2; color: #991b1b; }
      .status-rejected { background: #fecaca; color: #991b1b; }
      .event-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #1e40af; }
      .footer { background: #374151; color: white; padding: 20px; text-align: center; font-size: 14px; }
      .button { display: inline-block; padding: 12px 24px; background: #1e40af; color: white; text-decoration: none; border-radius: 6px; margin: 10px 0; }
    </style>
  `;

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      'Pending': 'status-pending',
      'Confirmed': 'status-confirmed',
      'Cancelled': 'status-cancelled',
      'Rejected': 'status-rejected'
    };
    return `<span class="status-badge ${statusMap[status] || 'status-pending'}">${status}</span>`;
  };

  switch (type) {
    case 'registration_created':
      return `
        ${baseStyles}
        <div class="email-container">
          <div class="header">
            <h1>Registration Received</h1>
            <p>Adventist Youth Rwanda</p>
          </div>
          <div class="content">
            <h2>Hello ${user?.name || 'Valued Member'}!</h2>
            <p>Thank you for registering for our event. Your registration has been received and is currently under review.</p>
            
            <div class="event-details">
              <h3>Event Details</h3>
              <p><strong>Event:</strong> ${event?.title || 'N/A'}</p>
              <p><strong>Date:</strong> ${event?.startDate ? formatDate(event.startDate) : 'TBA'}</p>
              <p><strong>Location:</strong> ${event?.location || 'TBA'}</p>
              <p><strong>Registration Status:</strong> ${getStatusBadge('Pending')}</p>
            </div>
            
            <p>We will review your registration and notify you of the status within 24-48 hours.</p>
            <p>If you have any questions, please don't hesitate to contact us.</p>
          </div>
          <div class="footer">
            <p>Adventist Youth Rwanda Union</p>
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `;

    case 'registration_confirmed':
      return `
        ${baseStyles}
        <div class="email-container">
          <div class="header">
            <h1>Registration Confirmed! 🎉</h1>
            <p>Adventist Youth Rwanda</p>
          </div>
          <div class="content">
            <h2>Congratulations ${user?.name || 'Valued Member'}!</h2>
            <p>Great news! Your registration has been confirmed. We're excited to have you join us for this event.</p>
            
            <div class="event-details">
              <h3>Event Details</h3>
              <p><strong>Event:</strong> ${event?.title || 'N/A'}</p>
              <p><strong>Date:</strong> ${event?.startDate ? formatDate(event.startDate) : 'TBA'}</p>
              <p><strong>Location:</strong> ${event?.location || 'TBA'}</p>
              <p><strong>Registration Status:</strong> ${getStatusBadge('Confirmed')}</p>
            </div>
            
            <p><strong>What's Next?</strong></p>
            <ul>
              <li>Please arrive 15 minutes before the event starts</li>
              <li>Bring a valid ID for check-in</li>
              <li>Check your email for any additional updates</li>
            </ul>
            
            <p>We look forward to seeing you there!</p>
          </div>
          <div class="footer">
            <p>Adventist Youth Rwanda Union</p>
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `;

    case 'registration_rejected':
      return `
        ${baseStyles}
        <div class="email-container">
          <div class="header">
            <h1>Registration Update</h1>
            <p>Adventist Youth Rwanda</p>
          </div>
          <div class="content">
            <h2>Hello ${user?.name || 'Valued Member'},</h2>
            <p>We regret to inform you that your registration for the following event could not be confirmed at this time.</p>
            
            <div class="event-details">
              <h3>Event Details</h3>
              <p><strong>Event:</strong> ${event?.title || 'N/A'}</p>
              <p><strong>Date:</strong> ${event?.startDate ? formatDate(event.startDate) : 'TBA'}</p>
              <p><strong>Location:</strong> ${event?.location || 'TBA'}</p>
              <p><strong>Registration Status:</strong> ${getStatusBadge('Rejected')}</p>
            </div>
            
            <p><strong>Reason:</strong> ${registration?.cancellationReason || 'Event capacity has been reached or registration requirements not met.'}</p>
            
            <p>We encourage you to register for future events. Please keep an eye on our announcements for upcoming opportunities.</p>
            
            <p>If you believe this is an error, please contact us immediately.</p>
          </div>
          <div class="footer">
            <p>Adventist Youth Rwanda Union</p>
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `;

    case 'registration_cancelled':
      return `
        ${baseStyles}
        <div class="email-container">
          <div class="header">
            <h1>Registration Cancelled</h1>
            <p>Adventist Youth Rwanda</p>
          </div>
          <div class="content">
            <h2>Hello ${user?.name || 'Valued Member'},</h2>
            <p>Your registration for the following event has been cancelled.</p>
            
            <div class="event-details">
              <h3>Event Details</h3>
              <p><strong>Event:</strong> ${event?.title || 'N/A'}</p>
              <p><strong>Date:</strong> ${event?.startDate ? formatDate(event.startDate) : 'TBA'}</p>
              <p><strong>Location:</strong> ${event?.location || 'TBA'}</p>
              <p><strong>Registration Status:</strong> ${getStatusBadge('Cancelled')}</p>
            </div>
            
            <p><strong>Reason:</strong> ${registration?.cancellationReason || 'Registration cancelled by request.'}</p>
            
            <p>We hope to see you at future events. Please check our upcoming events for new opportunities.</p>
          </div>
          <div class="footer">
            <p>Adventist Youth Rwanda Union</p>
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `;

    case 'registration_updated':
      return `
        ${baseStyles}
        <div class="email-container">
          <div class="header">
            <h1>Registration Updated</h1>
            <p>Adventist Youth Rwanda</p>
          </div>
          <div class="content">
            <h2>Hello ${user?.name || 'Valued Member'},</h2>
            <p>Your registration has been updated with the following information:</p>
            
            <div class="event-details">
              <h3>Event Details</h3>
              <p><strong>Event:</strong> ${event?.title || 'N/A'}</p>
              <p><strong>Date:</strong> ${event?.startDate ? formatDate(event.startDate) : 'TBA'}</p>
              <p><strong>Location:</strong> ${event?.location || 'TBA'}</p>
              <p><strong>Registration Status:</strong> ${getStatusBadge(registration?.status || 'Pending')}</p>
            </div>
            
            <p>Please review the updated information and contact us if you have any questions.</p>
          </div>
          <div class="footer">
            <p>Adventist Youth Rwanda Union</p>
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `;

    default:
      return `
        ${baseStyles}
        <div class="email-container">
          <div class="header">
            <h1>Registration Notification</h1>
            <p>Adventist Youth Rwanda</p>
          </div>
          <div class="content">
            <h2>Hello ${user?.name || 'Valued Member'},</h2>
            <p>This is a notification regarding your event registration.</p>
            <div class="event-details">
              <h3>Event Details</h3>
              <p><strong>Event:</strong> ${event?.title || 'N/A'}</p>
              <p><strong>Status:</strong> ${getStatusBadge(registration?.status || 'Pending')}</p>
            </div>
          </div>
          <div class="footer">
            <p>Adventist Youth Rwanda Union</p>
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `;
  }
};

export const getEmailSubject = (type, eventTitle) => {
  const subjects = {
    'registration_created': `Registration Received - ${eventTitle}`,
    'registration_confirmed': `Registration Confirmed - ${eventTitle}`,
    'registration_rejected': `Registration Update - ${eventTitle}`,
    'registration_cancelled': `Registration Cancelled - ${eventTitle}`,
    'registration_updated': `Registration Updated - ${eventTitle}`
  };
  
  return subjects[type] || `Registration Update - ${eventTitle}`;
};
