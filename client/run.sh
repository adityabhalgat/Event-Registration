#!/bin/bash

echo "🚀 Starting Deployment..."

# ========================
# 🔹 SYSTEM SETUP
# ========================
sudo apt update -y
sudo apt install -y curl git nginx

# ========================
# 🔹 NODE.js
# ========================
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# ========================
# 🔹 PM2
# ========================
sudo npm install -g pm2

# ========================
# 🔹 MONGODB
# ========================
echo "🍃 Installing MongoDB..."

curl -fsSL https://pgp.mongodb.com/server-7.0.asc | \
  sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg \
  --dearmor

echo "deb [ arch=amd64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | \
  sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

sudo apt update -y
sudo apt install -y mongodb-org

sudo systemctl start mongod
sudo systemctl enable mongod

# ========================
# 🔹 CLONE PROJECT
# ========================
cd ~
rm -rf Event-Registration
git clone https://github.com/adityabhalgat/Event-Registration.git
cd Event-Registration

# ========================
# 🔹 BACKEND SETUP
# ========================
echo "⚙️ Setting up backend..."

cd server
npm install

# Create .env
cat <<EOF > .env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/event-registration
EOF

# Ensure dotenv
if ! grep -q "dotenv" src/index.js; then
  sed -i '1i import dotenv from "dotenv";\ndotenv.config();' src/index.js
fi

# 🔥 SEED DATABASE (NEW ADDITION)
echo "🌱 Seeding database..."
node src/seedEvents.js

# Start backend
pm2 delete all
pm2 start src/index.js --name event-backend

cd ..

# ========================
# 🔹 FRONTEND SETUP
# ========================
echo "🎨 Setting up frontend..."

cd client
npm install

# Frontend env
cat <<EOF > .env
VITE_API_URL=/api
EOF

npm run build

# ========================
# 🔹 DEPLOY FRONTEND
# ========================
sudo rm -rf /var/www/html/*
sudo cp -r dist/* /var/www/html/

# ========================
# 🔹 NGINX CONFIG
# ========================
echo "🌐 Configuring NGINX..."

sudo tee /etc/nginx/sites-available/default > /dev/null <<EOF
server {
    listen 80;
    server_name _;

    root /var/www/html;
    index index.html;

    location / {
        try_files \$uri /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
    }
}
EOF

sudo systemctl restart nginx

# ========================
# 🔹 DEBUG CHECKS
# ========================
echo "🔍 Running checks..."

pm2 list
curl http://localhost:5000
curl http://localhost/api/events

# ========================
# 🔹 SAVE PM2
# ========================
pm2 save
pm2 startup systemd -u ubuntu --hp /home/ubuntu

echo "✅ Deployment Complete!"
echo "🌐 Open: http://$(curl -s ifconfig.me)"
