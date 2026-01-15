#!/bin/bash

# struct
mkdir -p templates src/{controllers,services,routes,models,config,middleware}

# files
touch src/app.js src/server.js src/config/db.js .env
touch src/middleware/{auth.middleware.js,error.middleware.js}

touch src/controllers/BaseController.js src/services/BaseService.js src/routes/BaseRoute.js

touch templates/{controller,service,model,route}.js

echo "Structura e gata!"