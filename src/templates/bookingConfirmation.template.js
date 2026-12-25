function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatDateTime(value) {
    if (!value) return 'TBA';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return date.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    });
}

function formatSeats(seats, noOfSeats) {
    if (Array.isArray(seats) && seats.length > 0) {
        return seats
            .map((seat) => {
                if (typeof seat === 'object' && seat !== null) {
                    const label = `${seat.row ?? ''}${seat.col ?? ''}`.trim() || String(seat.id ?? '');
                    return seat.type ? `${label} (${seat.type})` : label;
                }
                return String(seat);
            })
            .filter(Boolean)
            .join(', ');
    }
    if (typeof seats === 'string' && seats.trim()) {
        return seats.trim();
    }
    if (noOfSeats) {
        return `${noOfSeats} seat(s) (assigned at check-in)`;
    }
    return 'Assigned at check-in';
}

function formatAmount(totalCost, currency = 'INR') {
    if (totalCost === undefined || totalCost === null || totalCost === '') {
        return 'N/A';
    }
    const num = Number(totalCost);
    if (!Number.isFinite(num)) {
        return String(totalCost);
    }
    try {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency,
            maximumFractionDigits: 2,
        }).format(num);
    } catch {
        return `${currency} ${num}`;
    }
}

function bookingConfirmationTemplate(data = {}) {
    const bookingId = data.bookingId ?? 'N/A';
    const flightNumber = data.flightNumber || 'N/A';
    const from = data.departureAirportId || data.origin || 'N/A';
    const to = data.arrivalAirportId || data.destination || 'N/A';
    const departureTime = formatDateTime(data.departureTime);
    const arrivalTime = formatDateTime(data.arrivalTime);
    const boardingGate = data.boardingGate || 'TBA';
    const seatList = formatSeats(data.seats, data.noOfSeats);
    const totalCost = formatAmount(data.totalCost, data.currency);
    const passengerName = data.passengerName || 'Traveller';
    const status = (data.status || 'CONFIRMED').toUpperCase();

    const subject = data.subject || `Booking Confirmed — #${bookingId}${flightNumber !== 'N/A' ? ` (${flightNumber})` : ''}`;

    const text = [
        `Hello ${passengerName},`,
        '',
        'Your flight booking has been confirmed.',
        '',
        `Booking ID: #${bookingId}`,
        `Status: ${status}`,
        `Flight Number: ${flightNumber}`,
        `Route: ${from} -> ${to}`,
        `Departure: ${departureTime}`,
        `Arrival: ${arrivalTime}`,
        `Boarding Gate: ${boardingGate}`,
        `Seats: ${seatList}`,
        `Total Cost: ${totalCost}`,
        '',
        'Please arrive at the airport at least 2 hours before departure.',
        'Thank you for flying with us!',
    ].join('\n');

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f3f6fa;font-family:Arial,Helvetica,sans-serif;color:#1e293b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f3f6fa;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
          <!-- Header -->
          <tr>
            <td style="background-color:#0f172a;padding:24px 28px;color:#ffffff;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <div style="font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#94a3b8;margin-bottom:6px;">Airline Booking Service</div>
                    <div style="font-size:22px;font-weight:bold;margin:0;">Booking Confirmed</div>
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;background-color:#16a34a;color:#ffffff;font-size:12px;font-weight:bold;padding:6px 12px;border-radius:999px;letter-spacing:0.5px;">${escapeHtml(status)}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Greeting -->
          <tr>
            <td style="padding:24px 28px 8px 28px;">
              <p style="margin:0 0 8px 0;font-size:15px;">Hi <strong>${escapeHtml(passengerName)}</strong>,</p>
              <p style="margin:0;font-size:14px;color:#475569;line-height:1.5;">
                Your payment was successful and your flight is confirmed. Here are your booking details:
              </p>
            </td>
          </tr>

          <!-- Route Banner -->
          <tr>
            <td style="padding:16px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;">
                <tr>
                  <td width="38%" style="padding:18px 20px;">
                    <div style="font-size:11px;text-transform:uppercase;color:#64748b;letter-spacing:0.8px;">From</div>
                    <div style="font-size:26px;font-weight:bold;color:#0f172a;margin-top:4px;">${escapeHtml(from)}</div>
                    <div style="font-size:12px;color:#475569;margin-top:4px;">${escapeHtml(departureTime)}</div>
                  </td>
                  <td width="24%" align="center" valign="middle" style="padding:18px 8px;">
                    <div style="font-size:11px;color:#2563eb;font-weight:bold;letter-spacing:0.6px;margin-bottom:8px;">${escapeHtml(flightNumber)}</div>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                      <tr>
                        <td width="7" valign="middle" style="font-size:0;line-height:0;">
                          <div style="width:7px;height:7px;border-radius:50%;background-color:#2563eb;"></div>
                        </td>
                        <td valign="middle" style="font-size:0;line-height:0;">
                          <div style="border-top:2px dashed #94a3b8;width:100%;height:0;font-size:0;line-height:0;"></div>
                        </td>
                        <td width="8" valign="middle" style="font-size:0;line-height:0;">
                          <div style="width:0;height:0;border-top:5px solid transparent;border-bottom:5px solid transparent;border-left:8px solid #2563eb;"></div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td width="38%" align="right" style="padding:18px 20px;">
                    <div style="font-size:11px;text-transform:uppercase;color:#64748b;letter-spacing:0.8px;">To</div>
                    <div style="font-size:26px;font-weight:bold;color:#0f172a;margin-top:4px;">${escapeHtml(to)}</div>
                    <div style="font-size:12px;color:#475569;margin-top:4px;">${escapeHtml(arrivalTime)}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Details Table -->
          <tr>
            <td style="padding:8px 28px 16px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;color:#64748b;">Booking ID</td>
                  <td align="right" style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:bold;color:#0f172a;">#${escapeHtml(bookingId)}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;color:#64748b;">Flight Number</td>
                  <td align="right" style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:bold;color:#0f172a;">${escapeHtml(flightNumber)}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;color:#64748b;">Boarding Gate</td>
                  <td align="right" style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:bold;color:#0f172a;">${escapeHtml(boardingGate)}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;color:#64748b;">Seat(s)</td>
                  <td align="right" style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:bold;color:#0f172a;">${escapeHtml(seatList)}</td>
                </tr>
                <tr>
                  <td style="padding:14px 0 4px 0;font-size:14px;font-weight:bold;color:#0f172a;">Total Paid</td>
                  <td align="right" style="padding:14px 0 4px 0;font-size:18px;font-weight:bold;color:#16a34a;">${escapeHtml(totalCost)}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Notice -->
          <tr>
            <td style="padding:4px 28px 24px 28px;">
              <div style="background-color:#eff6ff;border-left:4px solid #2563eb;padding:12px 16px;border-radius:6px;font-size:13px;color:#1e3a8a;line-height:1.5;">
                Please arrive at the airport at least <strong>2 hours</strong> before departure with a valid government ID.
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#f8fafc;border-top:1px solid #e2e8f0;padding:16px 28px;text-align:center;font-size:12px;color:#64748b;">
              Thank you for flying with us.<br />
              This is an automated confirmation email — please do not reply.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    return { subject, text, html };
}

module.exports = bookingConfirmationTemplate;
