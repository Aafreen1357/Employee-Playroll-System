
# install flask
# pip install flask or python -m pip install flask
# cors is required when we'll be using frontend and backend (domains) separately
# pip install flask-cors or python -m pip install flask-cors - no need here

from flask import Flask, jsonify, request, render_template
# from flask_cors import CORS
import pyodbc

conn = pyodbc.connect('DRIVER={SQL Server};SERVER=OBITO\\SQLEXPRESS;DATABASE=KPayPro;Trusted_Connection=yes;')
cursor = conn.cursor()

app= Flask(__name__)

@app.route('/')
def index():
    # return jsonify({"message": "Welcome to the app API!"})
    return render_template('welcome_page.html')

@app.route('/org-manage', methods=['POST'])
def manage_org():
    data = request.get_json()
    if not data:
        return jsonify({"error": "No data provided"}), 400
    cursor.execute("""
        EXEC sp_manage_organization
            @action_type = ?,
            @org_name = ?,
            @registration_no = ?,
            @established_year = ?,
            @industry_type = ?,
            @contact_email = ?,
            @contact_phone = ?,
            @secondary_number = ?,
            @address = ?,
            @city = ?,
            @state = ?,
            @country = ?,
            @password = ?
    """, (
        data.get("action_type"),
        data.get("name"),
        data.get("gstNumber"),
        data.get("established_year"),
        data.get("industry_type"),
        data.get("email"),
        data.get("primaryPhone"),
        data.get("secondaryPhone"),
        data.get("address"),
        data.get("city"),
        data.get("state"),
        data.get("country"),
        data.get("password")
    ))

    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({"message": f"{data.get('action_type').capitalize()} successful!"})



if __name__ == '__main__':
    app.run(debug=True)