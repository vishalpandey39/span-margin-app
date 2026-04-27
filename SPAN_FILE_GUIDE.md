# SPAN File Upload Guide

## How to Share Your SPAN File

### Option 1: Copy File to Workspace (Recommended)
1. Copy your SPAN file to: `c:\Users\User\Desktop\newapp\`
2. Name it something like: `span_file.csv` or `span_file.xlsx`
3. I'll be able to read it and understand its structure

### Option 2: Share Sample Data
If the file is too large, you can:
1. Open the file in Excel/Notepad
2. Copy the first 10-20 rows (including header row)
3. Paste it here in the chat

### Option 3: Describe the Format
Tell me:
- What columns are in your SPAN file?
- What are the column names?
- What format is it (CSV, Excel, etc.)?

## Current Supported Formats

The application currently supports these column name variations:
- **Client ID**: Client ID, ClientID, client_id, CLIENT_ID, ClientId
- **Client Name**: Client Name, ClientName, client_name, CLIENT_NAME
- **Total Margin**: Total Margin, TotalMargin, total_margin, MARGIN, Margin
- **Available Margin**: Available Margin, AvailableMargin, available_margin, AVAILABLE, Available
- **Shortfall**: Shortfall, SHORTFALL, shortfall
- **Positions**: Positions, positions (optional, JSON format)

Once you share your file or sample, I'll update the processor to match your exact format!
