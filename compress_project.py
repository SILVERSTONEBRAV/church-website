import os
import zipfile

def zip_project(output_filename, root_dir, exclude_dirs, exclude_files):
    with zipfile.ZipFile(output_filename, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(root_dir):
            # Modify dirs in-place to skip excluded directories
            dirs[:] = [d for d in dirs if d not in exclude_dirs]
            
            for file in files:
                if file in exclude_files or file == output_filename:
                    continue
                
                # Check for extensions to exclude
                if file.endswith('.pyc') or file.endswith('.pyo') or file.endswith('.pyd'):
                    continue

                file_path = os.path.join(root, file)
                
                # Double check if it matches output (absolute path check)
                if os.path.abspath(file_path) == os.path.abspath(output_filename):
                    continue

                arcname = os.path.relpath(file_path, root_dir)
                
                try:
                    print(f"Adding {arcname}")
                    zipf.write(file_path, arcname)
                except Exception as e:
                    print(f"FAILED to add {arcname}: {e}")

if __name__ == "__main__":
    output_zip = "project_deploy.zip"
    base_dir = os.getcwd()
    
    # Directories to exclude
    exclude_dirs = {
        'node_modules', 
        '.venv', 
        'venv', 
        'env', 
        '.git', 
        '__pycache__', 
        '.idea', 
        '.vscode',
        'dist'
    }
    
    # Files to exclude
    exclude_files = {
        os.path.basename(__file__), 
        '.DS_Store',
        'Thumbs.db',
        '.zip', 
        'project_deploy.zip',
        '.gitignore'
    }

    try:
        if os.path.exists(output_zip):
            os.remove(output_zip)
        zip_project(output_zip, base_dir, exclude_dirs, exclude_files)
        print(f"Successfully created {output_zip}")
    except Exception as e:
        print(f"Error creating zip: {e}")
