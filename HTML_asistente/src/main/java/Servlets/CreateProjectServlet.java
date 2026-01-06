package Servlets;
import Util.DB;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.*;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;

@WebServlet(name = "CreateProjectServlet", urlPatterns = {"/CreateProjectServlet"})
public class CreateProjectServlet extends HttpServlet {
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("application/json;charset=UTF-8");
        String driver = "com.mysql.cj.jdbc.Driver";
        String url = "jdbc:mysql://localhost:3306/usuarios?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";
        
        try (PrintWriter out = response.getWriter()) {
            String usuario = request.getParameter("usuario");
            String nombreProyecto = request.getParameter("nombre_proyecto");

            DB db = new DB();
            try {
                db.setConnection(driver, url);
                Connection con = db.getConnection();

                // 1. Obtener ID Usuario
                PreparedStatement psId = con.prepareStatement("SELECT idLOGIN FROM login WHERE USERNAME = ?");
                psId.setString(1, usuario);
                ResultSet rsId = psId.executeQuery();
                if(!rsId.next()) { out.print("{\"status\":\"error\",\"message\":\"Usuario no encontrado\"}"); return; }
                int idUsuario = rsId.getInt("idLOGIN");

                // 2. VALIDACIÓN: ¿Ya existe el proyecto?
                PreparedStatement psCheck = con.prepareStatement("SELECT id_proyecto FROM proyectos WHERE id_usuario = ? AND nombre_proyecto = ?");
                psCheck.setInt(1, idUsuario);
                psCheck.setString(2, nombreProyecto);
                if (psCheck.executeQuery().next()) {
                    out.print("{\"status\":\"error\",\"message\":\"Ya tienes un proyecto con este nombre.\"}");
                    db.closeConnection();
                    return;
                }

                // 3. Crear Proyecto
                PreparedStatement psProj = con.prepareStatement("INSERT INTO proyectos (id_usuario, nombre_proyecto) VALUES (?, ?)", Statement.RETURN_GENERATED_KEYS);
                psProj.setInt(1, idUsuario);
                psProj.setString(2, nombreProyecto);
                psProj.executeUpdate();
                
                ResultSet rsKeys = psProj.getGeneratedKeys();
                int idProyecto = 0;
                if(rsKeys.next()) idProyecto = rsKeys.getInt(1);

                // 4. Crear archivo index.html por defecto
                String htmlDefault = "<html>\n<body>\n  <h1>Bienvenido a " + nombreProyecto + "</h1>\n</body>\n</html>";
                PreparedStatement psFile = con.prepareStatement("INSERT INTO archivos (id_proyecto, nombre_archivo, contenido) VALUES (?, ?, ?)");
                psFile.setInt(1, idProyecto);
                psFile.setString(2, "index.html");
                psFile.setString(3, htmlDefault);
                psFile.executeUpdate();

                out.print("{\"status\":\"success\",\"id_proyecto\":" + idProyecto + "}");
                db.closeConnection();
            } catch (Exception e) { 
                // Capturamos error de duplicado por si falla la validación manual (doble seguridad)
                if(e.getMessage().contains("Duplicate")) {
                    out.print("{\"status\":\"error\",\"message\":\"El nombre ya existe.\"}");
                } else {
                    out.print("{\"status\":\"error\",\"message\":\"" + e.toString() + "\"}"); 
                }
            }
        }
    }
}