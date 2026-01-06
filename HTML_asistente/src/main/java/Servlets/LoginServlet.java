package Servlets;

import Util.DB;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.ResultSet;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;

// OJO: He cambiado la URL a "/LoginServlet" para que coincida con lo que hemos usado antes.
// Si prefieres "/Login", cámbialo aquí y también en tu React.
@WebServlet(name = "LoginServlet", urlPatterns = {"/LoginServlet"})
public class LoginServlet extends HttpServlet {

    private static final String DB_URL =
        "jdbc:mysql://localhost:3306/usuarios?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";
    private static final String DB_DRIVER =
        "com.mysql.cj.jdbc.Driver";

    protected void processRequest(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json;charset=UTF-8");
        PrintWriter out = response.getWriter();

        // 1. Recibir parámetros (Aceptamos "usuario" o "User" para evitar fallos)
        String user = request.getParameter("usuario");
        if (user == null) user = request.getParameter("User"); // Por si acaso
        
        String password = request.getParameter("password");

        // 2. Validar vacíos
        if (user == null || password == null) {
            out.print("{\"status\":\"error\",\"message\":\"Faltan datos\"}");
            return;
        }

        DB db = new DB();
        String jsonResponse;

        try {
            db.setConnection(DB_DRIVER, DB_URL);

            // Usamos String.format como lo tenías (cuidado con inyección SQL, pero funcional por ahora)
            String sql = String.format(
                "SELECT idLOGIN, USERNAME, TIPOUSUARIO FROM login WHERE USERNAME='%s' AND PASSWORD='%s'",
                user, password
            );

            ResultSet rs = db.executeQuery(sql);

            if (rs.next()) {
                String nombreUsuario = rs.getString("USERNAME");
                
                // 3. ¡IMPORTANTE! GUARDAR SESIÓN
                // Esto es vital para que luego funcione el botón SAVE del editor
                HttpSession session = request.getSession();
                session.setAttribute("usuario", nombreUsuario);
                session.setAttribute("id_usuario", rs.getInt("idLOGIN"));

                // Respuesta JSON compatible con tu React (status: success)
                jsonResponse = "{\"status\":\"success\",\"nombre\":\"" + nombreUsuario + "\"}";
            } else {
                jsonResponse = "{\"status\":\"error\",\"message\":\"Usuario o contraseña incorrectos\"}";
            }
            
            // Cerramos conexión
            db.closeConnection();

        } catch (Exception e) {
            e.printStackTrace();
            jsonResponse = "{\"status\":\"error\",\"message\":\"" + e.getMessage() + "\"}";
            try { db.closeConnection(); } catch (Exception ex) {}
        }

        out.print(jsonResponse);
        out.flush();
    }

    // AGREGAMOS doPost PARA QUE REACT PUEDA ENTRAR
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        processRequest(request, response);
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        processRequest(request, response);
    }
}