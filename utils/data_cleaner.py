import re
import json
from typing import Any, Dict, List, Union
from datetime import datetime
import unicodedata

class DataCleaner:
    """AI-powered data cleaning and validation"""
    
    def __init__(self):
        self.stats = {
            'total_records': 0,
            'cleaned_records': 0,
            'removed_records': 0,
            'fixed_fields': 0,
            'issues_found': []
        }
    
    def clean(self, data: Union[List[Dict], Dict], options: Dict) -> Dict:
        """Esasy cleaning funksiýasy"""
        self.stats = {
            'total_records': 0,
            'cleaned_records': 0,
            'removed_records': 0,
            'fixed_fields': 0,
            'issues_found': []
        }
        
        if isinstance(data, dict):
            data = [data]
        
        self.stats['total_records'] = len(data)
        cleaned_data = []
        
        for record in data:
            cleaned_record = self._clean_record(record, options)
            if cleaned_record is not None:
                cleaned_data.append(cleaned_record)
                self.stats['cleaned_records'] += 1
            else:
                self.stats['removed_records'] += 1
        
        return {
            'data': cleaned_data,
            'stats': self.stats
        }
    
    def _clean_record(self, record: Dict, options: Dict) -> Union[Dict, None]:
        """Bir recordy arassalamak"""
        if not isinstance(record, dict):
            return None
        
        cleaned = {}
        
        for key, value in record.items():
            # Key arassalamak
            clean_key = self._clean_key(key)
            
            # Value arassalamak
            clean_value = self._clean_value(value, options)
            
            if clean_value is not None:
                cleaned[clean_key] = clean_value
                if clean_value != value:
                    self.stats['fixed_fields'] += 1
        
        # Boş recordlary aýyrmak
        if options.get('remove_empty', False) and not cleaned:
            return None
        
        # Dublikatları aýyrmak
        if options.get('remove_duplicates', False):
            if self._is_duplicate(cleaned):
                return None
        
        return cleaned
    
    def _clean_key(self, key: str) -> str:
        """Key/field name arassalamak"""
        if not isinstance(key, str):
            key = str(key)
        
        # Boş ýerleri aýyrmak
        key = key.strip()
        
        # Aşakdaky registre geçirmek
        key = key.lower()
        
        # Ýörite nyşanlary aýyrmak
        key = re.sub(r'[^\w\s-]', '', key)
        
        # Boş ýerleri underscore bilen çalyşmak
        key = re.sub(r'[\s-]+', '_', key)
        
        return key
    
    def _clean_value(self, value: Any, options: Dict) -> Any:
        """Value arassalamak"""
        # None we boş bahalary işlemek
        if value is None or value == '':
            return None if options.get('remove_nulls', False) else value
        
        # String bahalar
        if isinstance(value, str):
            return self._clean_string(value, options)
        
        # List bahalar
        elif isinstance(value, list):
            return [self._clean_value(item, options) for item in value]
        
        # Dict bahalar (nested)
        elif isinstance(value, dict):
            return self._clean_record(value, options)
        
        # Beýleki görnüşler
        return value
    
    def _clean_string(self, text: str, options: Dict) -> str:
        """String bahany arassalamak"""
        # Boş ýerleri aýyrmak
        text = text.strip()
        
        # HTML taglary aýyrmak
        if options.get('remove_html', True):
            text = re.sub(r'<[^>]+>', '', text)
        
        # Köp boş ýerleri bir boş ýere öwürmek
        text = re.sub(r'\s+', ' ', text)
        
        # Special characters normallaşdyrmak
        if options.get('normalize_unicode', True):
            text = unicodedata.normalize('NFKC', text)
        
        # Email adresleri tassyklamak
        if '@' in text and options.get('validate_emails', True):
            if not self._is_valid_email(text):
                self.stats['issues_found'].append(f'Invalid email: {text}')
        
        # URL-leri tassyklamak
        if text.startswith(('http://', 'https://')) and options.get('validate_urls', True):
            if not self._is_valid_url(text):
                self.stats['issues_found'].append(f'Invalid URL: {text}')
        
        # Phone number formatlamak
        if options.get('format_phones', True):
            text = self._format_phone(text)
        
        return text
    
    def _is_valid_email(self, email: str) -> bool:
        """Email tassyklamak"""
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        return bool(re.match(pattern, email))
    
    def _is_valid_url(self, url: str) -> bool:
        """URL tassyklamak"""
        pattern = r'^https?://[^\s/$.?#].[^\s]*$'
        return bool(re.match(pattern, url))
    
    def _format_phone(self, text: str) -> str:
        """Telefon belgiläri formatlamak"""
        # Diňe sanlary almak
        digits = re.sub(r'\D', '', text)
        
        # Eger 10+ san bolsa, formatlamak
        if len(digits) >= 10:
            return f'+{digits[:2]} ({digits[2:5]}) {digits[5:8]}-{digits[8:]}'
        
        return text
    
    def _is_duplicate(self, record: Dict) -> bool:
        """Dublikat barlamak (simplified)"""
        # Real production-da database ulanmaly
        return False
    
    def analyze(self, data: Union[List[Dict], Dict]) -> Dict:
        """Data analiz etmek"""
        if isinstance(data, dict):
            data = [data]
        
        analysis = {
            'total_records': len(data),
            'total_fields': 0,
            'field_types': {},
            'missing_values': {},
            'data_quality_score': 0,
            'recommendations': []
        }
        
        if not data:
            return analysis
        
        # Fieldlary sanalamak
        all_fields = set()
        for record in data:
            if isinstance(record, dict):
                all_fields.update(record.keys())
        
        analysis['total_fields'] = len(all_fields)
        
        # Her field üçin statistika
        for field in all_fields:
            field_values = []
            missing_count = 0
            
            for record in data:
                if isinstance(record, dict):
                    value = record.get(field)
                    if value is None or value == '':
                        missing_count += 1
                    else:
                        field_values.append(value)
            
            # Type kesgitlemek
            if field_values:
                value_types = set(type(v).__name__ for v in field_values)
                analysis['field_types'][field] = list(value_types)
            
            # Missing values
            if missing_count > 0:
                analysis['missing_values'][field] = {
                    'count': missing_count,
                    'percentage': round((missing_count / len(data)) * 100, 2)
                }
        
        # Data quality score hasaplamak
        quality_score = 100
        
        if analysis['missing_values']:
            avg_missing = sum(v['percentage'] for v in analysis['missing_values'].values()) / len(analysis['missing_values'])
            quality_score -= avg_missing
        
        analysis['data_quality_score'] = max(0, round(quality_score, 2))
        
        # Teklip bermek
        if analysis['data_quality_score'] < 70:
            analysis['recommendations'].append('Data quality pes. Cleaning gerek.')
        
        if analysis['missing_values']:
            analysis['recommendations'].append('Missing values bar. Null handling gerek.')
        
        if len(analysis['field_types']) > 50:
            analysis['recommendations'].append('Köp field bar. Feature selection etmeli.')
        
        return analysis