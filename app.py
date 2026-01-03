from flask import Flask, render_template, request, jsonify, send_file
from werkzeug.utils import secure_filename
import os
import json
from datetime import datetime
from utils.data_cleaner import DataCleaner
from utils.preprocessor import DataPreprocessor
import pandas as pd

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key-here-change-in-production'
app.config['UPLOAD_FOLDER'] = 'static/uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size
app.config['ALLOWED_EXTENSIONS'] = {'json', 'csv', 'xlsx'}

# Folder döretmek
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in app.config['ALLOWED_EXTENSIONS']

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/api/upload', methods=['POST'])
def upload_file():
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Faýl tapylmady'}), 400
        
        file = request.files['file']
        
        if file.filename == '':
            return jsonify({'error': 'Faýl saýlanmady'}), 400
        
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
            filename = f"{timestamp}_{filename}"
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(filepath)
            
            # Faýly okamak
            if filename.endswith('.json'):
                with open(filepath, 'r', encoding='utf-8') as f:
                    data = json.load(f)
            elif filename.endswith('.csv'):
                df = pd.read_csv(filepath)
                data = df.to_dict(orient='records')
            elif filename.endswith('.xlsx'):
                df = pd.read_excel(filepath)
                data = df.to_dict(orient='records')
            
            # Statistika
            stats = {
                'total_records': len(data) if isinstance(data, list) else 1,
                'filename': filename,
                'file_size': os.path.getsize(filepath),
                'upload_time': timestamp
            }
            
            return jsonify({
                'success': True,
                'filename': filename,
                'data_preview': data[:5] if isinstance(data, list) else data,
                'stats': stats
            })
        
        return jsonify({'error': 'Rugsat edilmedik faýl görnüşi. Diňe JSON, CSV, XLSX faýllar kabul edilýär.'}), 400
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/clean', methods=['POST'])
def clean_data():
    try:
        data = request.json
        filename = data.get('filename')
        options = data.get('options', {})
        
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        
        # Faýly okamak
        if filename.endswith('.json'):
            with open(filepath, 'r', encoding='utf-8') as f:
                raw_data = json.load(f)
        elif filename.endswith('.csv'):
            df = pd.read_csv(filepath)
            raw_data = df.to_dict(orient='records')
        elif filename.endswith('.xlsx'):
            df = pd.read_excel(filepath)
            raw_data = df.to_dict(orient='records')
        
        # AI Cleaning ulanmak
        cleaner = DataCleaner()
        cleaned_data = cleaner.clean(raw_data, options)
        
        # Netijeleri ýazmak
        output_filename = f"cleaned_{filename}"
        output_path = os.path.join(app.config['UPLOAD_FOLDER'], output_filename)
        
        with open(output_path, 'w', encoding='utf-8') as f:
            json.dump(cleaned_data['data'], f, indent=2, ensure_ascii=False)
        
        return jsonify({
            'success': True,
            'cleaned_data': cleaned_data['data'][:10],
            'stats': cleaned_data['stats'],
            'download_url': f'/api/download/{output_filename}'
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/preprocess', methods=['POST'])
def preprocess_data():
    try:
        data = request.json
        filename = data.get('filename')
        operations = data.get('operations', [])
        
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        
        # Faýly okamak
        if filename.endswith('.json'):
            with open(filepath, 'r', encoding='utf-8') as f:
                raw_data = json.load(f)
        elif filename.endswith('.csv'):
            df = pd.read_csv(filepath)
            raw_data = df.to_dict(orient='records')
        elif filename.endswith('.xlsx'):
            df = pd.read_excel(filepath)
            raw_data = df.to_dict(orient='records')
        
        # Preprocessing ulanmak
        preprocessor = DataPreprocessor()
        processed_data = preprocessor.process(raw_data, operations)
        
        # Netijeleri ýazmak
        output_filename = f"processed_{filename}"
        output_path = os.path.join(app.config['UPLOAD_FOLDER'], output_filename)
        
        with open(output_path, 'w', encoding='utf-8') as f:
            json.dump(processed_data['data'], f, indent=2, ensure_ascii=False)
        
        return jsonify({
            'success': True,
            'processed_data': processed_data['data'][:10],
            'stats': processed_data['stats'],
            'download_url': f'/api/download/{output_filename}'
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/download/<filename>')
def download_file(filename):
    try:
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        return send_file(filepath, as_attachment=True)
    except Exception as e:
        return jsonify({'error': str(e)}), 404

@app.route('/api/analyze', methods=['POST'])
def analyze_data():
    try:
        data = request.json
        filename = data.get('filename')
        
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        
        if filename.endswith('.json'):
            with open(filepath, 'r', encoding='utf-8') as f:
                raw_data = json.load(f)
        elif filename.endswith('.csv'):
            df = pd.read_csv(filepath)
            raw_data = df.to_dict(orient='records')
        elif filename.endswith('.xlsx'):
            df = pd.read_excel(filepath)
            raw_data = df.to_dict(orient='records')
        
        cleaner = DataCleaner()
        analysis = cleaner.analyze(raw_data)
        
        return jsonify({
            'success': True,
            'analysis': analysis
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5050)