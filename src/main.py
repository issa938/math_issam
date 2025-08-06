import os
import sys
# DON'T CHANGE THIS !!!
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from flask import Flask, send_from_directory
from src.models.user import db
from src.routes.user import user_bp
from src.routes.auth import auth_bp

app = Flask(__name__, static_folder=os.path.join(os.path.dirname(__file__), 'static'))
app.config['SECRET_KEY'] = 'math-tunisie-secret-key-2025'

# Register blueprints
app.register_blueprint(user_bp, url_prefix='/api')
app.register_blueprint(auth_bp, url_prefix='/api')

# Database configuration
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(os.path.dirname(__file__), 'database', 'app.db')}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

# Create tables
with app.app_context():
    db.create_all()

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    static_folder_path = app.static_folder
    if static_folder_path is None:
            return "Static folder not configured", 404

    # Handle specific routes
    if path == "student.html" or path == "student":
        student_path = os.path.join(static_folder_path, 'student.html')
        if os.path.exists(student_path):
            return send_from_directory(static_folder_path, 'student.html')
    
    if path == "teacher.html" or path == "teacher":
        teacher_path = os.path.join(static_folder_path, 'teacher.html')
        if os.path.exists(teacher_path):
            return send_from_directory(static_folder_path, 'teacher.html')
    
    if path == "parent.html" or path == "parent":
        parent_path = os.path.join(static_folder_path, 'parent.html')
        if os.path.exists(parent_path):
            return send_from_directory(static_folder_path, 'parent.html')
    
    if path == "admin.html" or path == "admin":
        admin_path = os.path.join(static_folder_path, 'admin.html')
        if os.path.exists(admin_path):
            return send_from_directory(static_folder_path, 'admin.html')

    # Handle static files
    if path != "" and os.path.exists(os.path.join(static_folder_path, path)):
        return send_from_directory(static_folder_path, path)
    else:
        # Default to index.html
        index_path = os.path.join(static_folder_path, 'index.html')
        if os.path.exists(index_path):
            return send_from_directory(static_folder_path, 'index.html')
        else:
            return "index.html not found", 404


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
