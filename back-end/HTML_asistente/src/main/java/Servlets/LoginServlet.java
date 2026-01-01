package Servlets; // Usa el nombre de paquete 'Servlets'

import Util.DB; // Importa tu clase de conexión a la DB
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.ResultSet;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet(name = "LoginServlet", urlPatterns = {"/Login"})
public class LoginServlet extends HttpServlet {

    // URL de tu base de datos MySQL (¡AJUSTA ESTO!)
    private static final String DB_URL = "jdbc:mysql://localhost:3307/usuarios?useSSL=false&serverTimezone=UTC";
    // Driver que usas (asegúrate de que el conector MySQL esté en las dependencias)
    private static final String DB_DRIVER = "com.mysql.cj.jdbc.Driver"; 

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        // 1. Configuración de la Respuesta JSON
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();
        String jsonResponse;
        
        // 2. Obtener Parámetros (desde React: ?User=...&password=...)
        String user = request.getParameter("User"); 
        String password = request.getParameter("password"); 
        
        // Objeto de tu clase DB
        DB dbConnection = new DB();

        try {
            // Conexión a la base de datos
            dbConnection.setConnection(DB_DRIVER, DB_URL);
            
            // 3. Preparar Consulta SQL
            // 🚨 NOTA: Para Statement (tu clase DB), se concatena, pero es MUY INSEGURO. 
            // En el mundo real, usa PreparedStatement.
            String sqlQuery = String.format(
                "SELECT TIPOUSUARIO FROM login WHERE USERNAME = '%s' AND PASSWORD = '%s'",
                user, password
            );

            // 4. Ejecutar Consulta
            ResultSet rs = dbConnection.executeQuery(sqlQuery);
            
            if (rs.next()) {
                // Credenciales Válidas: Obtiene el tipo de usuario de la columna 'TIPOUSUARIO'
                String tipoUsuario = rs.getString("TIPOUSUARIO");
                
                // Genera respuesta JSON exitosa (ej: {"status": "yes", "tipo": "administrador"})
                jsonResponse = String.format("{\"status\": \"yes\", \"tipo\": \"%s\"}", tipoUsuario);
            } else {
                // Credenciales No Válidas
                jsonResponse = "{\"status\": \"no\", \"tipo\": \"\"}";
            }

        } catch (Exception e) {
            // Manejo de errores de conexión o SQL
            System.err.println("Error en LoginServlet: " + e.getMessage());
            jsonResponse = "{\"status\": \"error\", \"message\": \"Error interno del servidor: " + e.getMessage().replace("\"", "'") + "\"}";
        } finally {
            // 5. Cerrar la Conexión (MUY IMPORTANTE)
            try {
                dbConnection.closeConnection();
            } catch (Exception e) {
                // Ignorar error al cerrar la conexión
            }
        }
        
        // 6. Enviar Respuesta
        out.print(jsonResponse);
        out.flush();
    }
}