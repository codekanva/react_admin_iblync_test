#!/bin/bash

sudo pm2 delete 0

sudo git pull origin https://codekanva:glpat-2X3LskeXvy-eWfQykCIr5G86MQp1OmVxMDN6Cw.01.1204ks2ie@gitlab.com/iksaas-group/react_admin_iblync.git

sudo npm i --legacy-peer-deps

sudo npm run build:prod

sudo pm2 start server.js --name "frontend_react"