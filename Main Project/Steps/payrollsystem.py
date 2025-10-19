
# install flask
# pip install flask or python -m pip install flask
# cors is required when we'll be using frontend and backend (domains) separately
# pip install flask-cors or python -m pip install flask-cors - no need here

from flask import Flask, jsonify, request, render_template, make_response
import pyodbc
import uuid

app = Flask(__name__)

# Database connection
conn = pyodbc.connect('DRIVER={SQL Server};SERVER=OBITO\\SQLEXPRESS;DATABASE=KPayPro;Trusted_Connection=yes;')

@app.route('/')
def index():
    return render_template('welcome_page.html')

@app.route('/org-manage', methods=['POST'])
def manage_org():
    data = request.get_json()
    if not data:
        return jsonify({"error": "No data provided"}), 400
    cursor = conn.cursor()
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
    return jsonify({"message": f"{data.get('action_type').capitalize()} successful!"})

@app.route('/user-manage', methods=['POST'])
def manage_user():
    data = request.get_json()
    if not data:
        return jsonify({"error": "No data provided"}), 400
    cursor = conn.cursor()
    cursor.execute("""
        EXEC sp_manage_user
            @action_type = ?,
            @user_name = ?,
            @org_id = ?,
            @designation = ?,
            @phone = ?,
            @address = ?,
            @email = ?,
            @account_num = ?,
            @bank_name = ?,
            @ifsc = ?,
            @password = ?,
            @display_name = ?,
            @bio = ?,
            @state = ?,
            @country = ?,
            @linkedin_url = ?,
            @status = ?,
            @birthdate = ?,
            @joining_date = ?,
            @updated_on = ?,
            @resigned_on = ?,
            @resignation_reason = ?
    """, (
        data.get("action_type"),
        data.get("user_name"),
        data.get("org_id"),
        data.get("designation"),
        data.get("phone"),
        data.get("address"),
        data.get("email"),
        data.get("account_num"),
        data.get("bank_name"),
        data.get("ifsc"),
        data.get("password"),
        data.get("display_name"),
        data.get("bio"),
        data.get("state"),
        data.get("country"),
        data.get("linkedin_url"),
        data.get("status"),
        data.get("birthdate"),
        data.get("joining_date"),
        data.get("updated_on"),
        data.get("resigned_on"),
        data.get("resignation_reason")
    ))
    conn.commit()
    cursor.close()
    return jsonify({"message": f"User {data.get('action_type').capitalize()} successful!"})

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    if not data or not data.get('email') or not data.get('password'):
        return jsonify({"error": "Email and password are required"}), 400

    cursor = conn.cursor()
    cursor.execute("""
        EXEC sp_manage_user
            @action_type = 'verify',
            @email = ?,
            @password = ?
    """, (data.get('email'), data.get('password')))
    
    result = cursor.fetchone()
    cursor.close()

    if result:
        # Create a session token (simplified; consider JWT for production)
        session_token = str(uuid.uuid4())
        response = make_response(jsonify({
            "message": "Login successful",
            "user_id": result[0],
            "email": result[1]
        }))
        # Set secure cookie
        response.set_cookie('session_token', session_token, httponly=True, secure=True, samesite='Strict')
        return response
    else:
        return jsonify({"error": "Invalid credentials or inactive user"}), 401

if __name__ == '__main__':
    app.run(debug=True)