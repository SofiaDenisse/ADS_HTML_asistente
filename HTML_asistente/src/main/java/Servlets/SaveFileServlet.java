package Servlets;
import Util.DB;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.*;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;

@WebServlet(name = "SaveFileServlet", urlPatterns = {"/SaveFileServlet"})
public class SaveFileServlet extends HttpServlet {
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("application/json;charset=UTF-8");
        String driver = "com.mysql.cj.jdbc.Driver";
        String url = "jdbc:mysql://localhost:3306/usuarios?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";
        
        try (PrintWriter out = response.getWriter()) {
            String idProyectoStr = request.getParameter("id_proyecto");
            String nombreArchivo = request.getParameter("nombre_archivo");
            String contenido = request.getParameter("contenido");
            String accion = request.getParameter("accion"); // "create" o "save"

            if(idProyectoStr == null || nombreArchivo == null) {
                out.print("{\"status\":\"error\",\"message\":\"Faltan datos\"}");
                return;
            }
            int idProyecto = Integer.parseInt(idProyectoStr);

            DB db = new DB();
            try {
                db.setConnection(driver, url);
                Connection con = db.getConnection();

                // 1. Verificar existencia
                PreparedStatement psCheck = con.prepareStatement("SELECT id_archivo FROM archivos WHERE id_proyecto = ? AND nombre_archivo = ?");
                psCheck.setInt(1, idProyecto);
                psCheck.setString(2, nombreArchivo);
                ResultSet rs = psCheck.executeQuery();
                boolean existe = rs.next();
                int idArchivo = existe ? rs.getInt("id_archivo") : -1;

                // 2. Lógica según acción
                if ("create".equals(accion)) {
                    if (existe) {
                        out.print("{\"status\":\"error\",\"message\":\"El archivo ya existe.\"}");
                        db.closeConnection();
                        return;
                    }
                    // Insertar nuevo
                    PreparedStatement psIn = con.prepareStatement("INSERT INTO archivos (id_proyecto, nombre_archivo, contenido) VALUES (?, ?, ?)");
                    psIn.setInt(1, idProyecto);
                    psIn.setString(2, nombreArchivo);
                    psIn.setString(3, contenido);
                    psIn.executeUpdate();
                    out.print("{\"status\":\"success\",\"message\":\"Archivo creado\"}");

                } else { 
                    // accion = "save" (o por defecto)
                    if (existe) {
                        // Actualizar existente
                        PreparedStatement psUp = con.prepareStatement("UPDATE archivos SET contenido = ? WHERE id_archivo = ?");
                        psUp.setString(1, contenido);
                        psUp.setInt(2, idArchivo);
                        psUp.executeUpdate();
                        out.print("{\"status\":\"success\",\"message\":\"Archivo guardado\"}");
                    } else {
                        // Upsert (si intentas guardar algo que no existe, lo crea)
                        PreparedStatement psIn = con.prepareStatement("INSERT INTO archivos (id_proyecto, nombre_archivo, contenido) VALUES (?, ?, ?)");
                        psIn.setInt(1, idProyecto);
                        psIn.setString(2, nombreArchivo);
                        psIn.setString(3, contenido);
                        psIn.executeUpdate();
                        out.print("{\"status\":\"success\",\"message\":\"Archivo nuevo guardado\"}");
                    }
                }

                db.closeConnection();
            } catch (Exception e) { 
                out.print("{\"status\":\"error\",\"message\":\"" + e.toString() + "\"}"); 
            }
        }
    }
}