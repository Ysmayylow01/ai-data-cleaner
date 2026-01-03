import re
import math
from typing import Any, Dict, List, Union
from datetime import datetime
import hashlib

class DataPreprocessor:
    """Data preprocessing we transformation"""
    
    def __init__(self):
        self.stats = {
            'operations_applied': 0,
            'records_transformed': 0,
            'errors': []
        }
    
    def process(self, data: Union[List[Dict], Dict], operations: List[str]) -> Dict:
        """Esasy preprocessing funksiýasy"""
        self.stats = {
            'operations_applied': 0,
            'records_transformed': 0,
            'errors': []
        }
        
        if isinstance(data, dict):
            data = [data]
        
        processed_data = data.copy()
        
        for operation in operations:
            try:
                if operation == 'normalize':
                    processed_data = self._normalize(processed_data)
                elif operation == 'standardize':
                    processed_data = self._standardize(processed_data)
                elif operation == 'encode':
                    processed_data = self._encode(processed_data)
                elif operation == 'tokenize':
                    processed_data = self._tokenize(processed_data)
                elif operation == 'vectorize':
                    processed_data = self._vectorize(processed_data)
                elif operation == 'aggregate':
                    processed_data = self._aggregate(processed_data)
                elif operation == 'transform':
                    processed_data = self._transform(processed_data)
                
                self.stats['operations_applied'] += 1
            
            except Exception as e:
                self.stats['errors'].append(f'{operation}: {str(e)}')
        
        self.stats['records_transformed'] = len(processed_data)
        
        return {
            'data': processed_data,
            'stats': self.stats
        }
    
    def _normalize(self, data: List[Dict]) -> List[Dict]:
        """Normalizasiýa (0-1 aralygyna getirmek)"""
        normalized = []
        
        # Numerik fieldlary tapmak
        numeric_fields = self._get_numeric_fields(data)
        
        # Her field üçin min/max tapmak
        for field in numeric_fields:
            values = [float(record.get(field, 0)) for record in data if record.get(field) is not None]
            if values:
                min_val = min(values)
                max_val = max(values)
                
                # Normalizasiýa etmek
                for record in data:
                    if field in record and record[field] is not None:
                        if max_val - min_val != 0:
                            record[field + '_normalized'] = round(
                                (float(record[field]) - min_val) / (max_val - min_val), 4
                            )
                        else:
                            record[field + '_normalized'] = 0.0
        
        return data
    
    def _standardize(self, data: List[Dict]) -> List[Dict]:
        """Standardizasiýa (mean=0, std=1)"""
        numeric_fields = self._get_numeric_fields(data)
        
        for field in numeric_fields:
            values = [float(record.get(field, 0)) for record in data if record.get(field) is not None]
            
            if values:
                mean = sum(values) / len(values)
                variance = sum((x - mean) ** 2 for x in values) / len(values)
                std = math.sqrt(variance) if variance > 0 else 1
                
                # Standardizasiýa etmek
                for record in data:
                    if field in record and record[field] is not None:
                        record[field + '_standardized'] = round(
                            (float(record[field]) - mean) / std, 4
                        )
        
        return data
    
    def _encode(self, data: List[Dict]) -> List[Dict]:
        """Categorical encoding (Label encoding)"""
        categorical_fields = self._get_categorical_fields(data)
        
        for field in categorical_fields:
            # Unique bahalary tapmak
            unique_values = set()
            for record in data:
                if field in record and record[field] is not None:
                    unique_values.add(str(record[field]))
            
            # Encoding map döretmek
            encoding_map = {val: idx for idx, val in enumerate(sorted(unique_values))}
            
            # Encode etmek
            for record in data:
                if field in record and record[field] is not None:
                    record[field + '_encoded'] = encoding_map[str(record[field])]
                    record[field + '_encoding_map'] = encoding_map
        
        return data
    
    def _tokenize(self, data: List[Dict]) -> List[Dict]:
        """Text tokenizasiýa"""
        for record in data:
            for key, value in record.items():
                if isinstance(value, str) and len(value) > 10:
                    # Basit tokenizasiýa
                    tokens = re.findall(r'\b\w+\b', value.lower())
                    record[key + '_tokens'] = tokens
                    record[key + '_token_count'] = len(tokens)
        
        return data
    
    def _vectorize(self, data: List[Dict]) -> List[Dict]:
        """Feature vectorization (TF-IDF simplified)"""
        text_fields = []
        
        # Text fieldlary tapmak
        if data:
            for key, value in data[0].items():
                if isinstance(value, str) and len(value) > 20:
                    text_fields.append(key)
        
        for field in text_fields:
            # Vocabulary döretmek
            vocabulary = set()
            for record in data:
                if field in record and isinstance(record[field], str):
                    words = re.findall(r'\b\w+\b', record[field].lower())
                    vocabulary.update(words)
            
            vocab_list = sorted(list(vocabulary))[:100]  # Top 100 söz
            
            # Vector döretmek
            for record in data:
                if field in record and isinstance(record[field], str):
                    words = re.findall(r'\b\w+\b', record[field].lower())
                    vector = [words.count(word) for word in vocab_list]
                    record[field + '_vector'] = vector
        
        return data
    
    def _aggregate(self, data: List[Dict]) -> List[Dict]:
        """Data agregasiýasy"""
        if not data:
            return data
        
        # Numeric fieldlar üçin statistika
        numeric_fields = self._get_numeric_fields(data)
        
        aggregated = {
            '_aggregation': {
                'total_records': len(data),
                'timestamp': datetime.now().isoformat()
            }
        }
        
        for field in numeric_fields:
            values = [float(record.get(field, 0)) for record in data if record.get(field) is not None]
            
            if values:
                aggregated['_aggregation'][field] = {
                    'sum': round(sum(values), 2),
                    'mean': round(sum(values) / len(values), 2),
                    'min': round(min(values), 2),
                    'max': round(max(values), 2),
                    'count': len(values)
                }
        
        # Agregasiýany her recorda goşmak
        for record in data:
            record['_aggregation_stats'] = aggregated['_aggregation']
        
        return data
    
    def _transform(self, data: List[Dict]) -> List[Dict]:
        """Dürli transformasiýalar"""
        for record in data:
            # Hash ID döretmek
            record_str = str(sorted(record.items()))
            record['_hash_id'] = hashlib.md5(record_str.encode()).hexdigest()[:16]
            
            # Timestamp goşmak
            record['_processed_at'] = datetime.now().isoformat()
            
            # Record size
            record['_record_size'] = len(str(record))
            
            # Field count
            record['_field_count'] = len(record)
        
        return data
    
    def _get_numeric_fields(self, data: List[Dict]) -> List[str]:
        """Numerik fieldlary tapmak"""
        if not data:
            return []
        
        numeric_fields = []
        
        for key, value in data[0].items():
            if isinstance(value, (int, float)):
                numeric_fields.append(key)
            elif isinstance(value, str):
                try:
                    float(value)
                    numeric_fields.append(key)
                except:
                    pass
        
        return numeric_fields
    
    def _get_categorical_fields(self, data: List[Dict]) -> List[str]:
        """Categorical fieldlary tapmak"""
        if not data:
            return []
        
        categorical_fields = []
        
        for key, value in data[0].items():
            if isinstance(value, str) and len(value) < 50:
                # Unique bahalary barlamak
                unique_count = len(set(str(r.get(key, '')) for r in data))
                if unique_count < len(data) * 0.5:  # 50% unique bolsa categorical
                    categorical_fields.append(key)
        
        return categorical_fields