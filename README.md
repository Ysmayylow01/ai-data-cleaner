# 🧠 AI Data Cleaner - Professional Data Processing Tool

AI-powered web application for cleaning and preprocessing JSON, CSV, and Excel data files.

## ✨ Features

### 🧹 Data Cleaning
- **Automated Duplicate Removal**: Intelligent detection and removal of duplicate records
- **Null Value Handling**: Smart null value detection and removal
- **Format Standardization**: Automatic formatting of emails, URLs, phone numbers
- **HTML Tag Removal**: Clean HTML tags from text data
- **Unicode Normalization**: Standardize special characters and encodings
- **Field Name Cleaning**: Automatic key normalization (lowercase, underscores)

### ⚙️ Data Preprocessing
- **Normalization**: Scale numeric values to 0-1 range
- **Standardization**: Z-score standardization (mean=0, std=1)
- **Categorical Encoding**: Label encoding for categorical variables
- **Text Tokenization**: Break text into tokens for NLP tasks
- **Feature Vectorization**: TF-IDF simplified vectorization
- **Aggregation**: Statistical summaries (sum, mean, min, max)
- **Transformation**: Hash IDs, timestamps, metadata addition

### 📊 Data Analysis
- **Quality Scoring**: Automatic data quality assessment
- **Field Type Detection**: Intelligent field type identification
- **Missing Value Analysis**: Comprehensive missing data reports
- **Statistics Generation**: Detailed statistical insights
- **Recommendations**: AI-powered suggestions for data improvements

### 🎨 Modern UI
- **Cyber Mint Theme**: Professional dark theme with neon accents
- **Drag & Drop**: Easy file upload interface
- **Real-time Progress**: Visual feedback during processing
- **Responsive Design**: Works on all devices
- **Interactive Dashboard**: Analytics and insights visualization

## 🚀 Installation

### Prerequisites
- Python 3.8 or higher
- pip package manager

### Step 1: Clone or Download
```bash
# Download etmek
# Ähli faýllary aşakdaky gurluşda gurnaň:

ai-data-cleaner/
│
├── app.py
├── config.py
├── requirements.txt
├── README.md
│
├── static/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── uploads/
│
├── templates/
│   ├── index.html
│   └── dashboard.html
│
└── utils/
    ├── __init__.py
    ├── data_cleaner.py
    └── preprocessor.py
```

### Step 2: Virtual Environment (Maslahat berilýär)
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/Mac
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 4: Create Required Folders
```bash
# Windows
mkdir static\uploads

# Linux/Mac
mkdir -p static/uploads
```

### Step 5: Run the Application
```bash
# Development mode
python app.py

# Production mode (Gunicorn)
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Step 6: Access the Application
Open your browser and navigate to:
```
http://localhost:5000
```

## 📖 Usage Guide

### 1. Upload Your Data
- Click "Choose File" or drag & drop your file
- Supported formats: JSON, CSV, XLSX
- Maximum file size: 16MB

### 2. Select Processing Options

#### Cleaning Options:
- ✅ **Remove null values**: Delete records with missing data
- ✅ **Remove duplicates**: Eliminate duplicate entries
- ✅ **Remove HTML tags**: Strip HTML from text fields
- ✅ **Normalize Unicode**: Standardize special characters
- 🔲 **Validate emails**: Check email format validity
- 🔲 **Validate URLs**: Verify URL structure

#### Preprocessing Options:
- 🔲 **Normalize**: Scale values to 0-1 range
- 🔲 **Standardize**: Apply z-score standardization
- 🔲 **Encode categorical**: Convert categories to numbers
- 🔲 **Tokenize text**: Split text into tokens
- 🔲 **Add aggregations**: Include statistical summaries
- 🔲 **Add transformations**: Add metadata and IDs

### 3. Process Data
Click "Process Data" to start cleaning and preprocessing

### 4. Download Results
Download the cleaned JSON file with the "Download Cleaned Data" button

## 🔧 Configuration

### Environment Variables
Create a `.env` file for production:
```bash
SECRET_KEY=your-secret-key-here
FLASK_ENV=production
MAX_CONTENT_LENGTH=16777216
```

### Custom Settings
Edit `config.py` to modify:
- File size limits
- Allowed file types
- Processing chunk sizes
- Session timeouts

## 📊 API Endpoints

### Upload File
```
POST /api/upload
Content-Type: multipart/form-data

Response:
{
  "success": true,
  "filename": "20250103_123456_data.json",
  "data_preview": [...],
  "stats": {...}
}
```

### Clean Data
```
POST /api/clean
Content-Type: application/json

Body:
{
  "filename": "uploaded_file.json",
  "options": {
    "remove_nulls": true,
    "remove_duplicates": true,
    ...
  }
}

Response:
{
  "success": true,
  "cleaned_data": [...],
  "stats": {...},
  "download_url": "/api/download/cleaned_file.json"
}
```

### Preprocess Data
```
POST /api/preprocess
Content-Type: application/json

Body:
{
  "filename": "cleaned_file.json",
  "operations": ["normalize", "encode", "tokenize"]
}

Response:
{
  "success": true,
  "processed_data": [...],
  "stats": {...}
}
```

### Analyze Data
```
POST /api/analyze
Content-Type: application/json

Body:
{
  "filename": "uploaded_file.json"
}

Response:
{
  "success": true,
  "analysis": {
    "total_records": 1000,
    "total_fields": 15,
    "data_quality_score": 87.5,
    "missing_values": {...},
    "recommendations": [...]
  }
}
```

## 🛠️ Development

### Project Structure
```
ai-data-cleaner/
├── app.py                 # Flask application & routes
├── config.py              # Configuration settings
├── requirements.txt       # Python dependencies
├── static/               # Static assets
│   ├── css/             # Stylesheets
│   ├── js/              # JavaScript files
│   └── uploads/         # Uploaded files (gitignore)
├── templates/           # HTML templates
│   ├── index.html       # Main page
│   └── dashboard.html   # Analytics dashboard
└── utils/               # Utility modules
    ├── data_cleaner.py  # Cleaning algorithms
    └── preprocessor.py  # Preprocessing functions
```

### Adding New Features

#### New Cleaning Option:
1. Add checkbox in `templates/index.html`
2. Implement logic in `utils/data_cleaner.py`
3. Update `DataCleaner.clean()` method

#### New Preprocessing Operation:
1. Add checkbox in `templates/index.html`
2. Implement method in `utils/preprocessor.py`
3. Update `DataPreprocessor.process()` method

## 🚀 Deployment

### Heroku
```bash
# Install Heroku CLI
heroku login
heroku create your-app-name

# Add Procfile
echo "web: gunicorn app:app" > Procfile

# Deploy
git push heroku main
```

### Docker
```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

EXPOSE 5000
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

### VPS (Ubuntu)
```bash
# Install dependencies
sudo apt update
sudo apt install python3-pip python3-venv nginx

# Setup application
cd /var/www
git clone your-repo
cd ai-data-cleaner
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Configure Nginx
sudo nano /etc/nginx/sites-available/ai-data-cleaner

# Start with systemd
sudo systemctl start ai-data-cleaner
sudo systemctl enable ai-data-cleaner
```

## 🔒 Security

- ✅ File type validation
- ✅ File size limits
- ✅ Secure filename handling
- ✅ CSRF protection (Flask default)
- ⚠️ Add rate limiting for production
- ⚠️ Implement user authentication if needed
- ⚠️ Use HTTPS in production

## 📈 Performance Tips

1. **Large Files**: Process in chunks (already implemented)
2. **Multiple Users**: Use Redis for session storage
3. **Database**: Add PostgreSQL for data persistence
4. **Caching**: Implement Redis caching for repeated operations
5. **Load Balancing**: Use multiple Gunicorn workers

## 🐛 Troubleshooting

### Issue: Upload fails
```bash
# Check permissions
chmod 755 static/uploads
```

### Issue: Module not found
```bash
# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### Issue: Port already in use
```bash
# Change port in app.py
app.run(port=5001)
```

## 📝 License

MIT License - Free to use and modify

## 👨‍💻 Author

Built with ❤️ for the diploma project at Oguz Han Engineering and Technology University of Turkmenistan

## 🤝 Contributing

Contributions welcome! Please feel free to submit pull requests.

## 📧 Support

For issues and questions, please create an issue in the repository.

---

**Happy Data Cleaning! 🎉**