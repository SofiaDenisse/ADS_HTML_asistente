package Servlets;

import Util.DB;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet(name = "SaveServlet", urlPatterns = {"/SaveServlet"})
public class SaveServlet extends HttpServlet {

    protected void processRequest(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        response.setContentType("application/json;charset=UTF-8");
        String driver = "com.mysql.cj.jdbc.Driver";
        String url = "jdbc:mysql://localhost:3306/usuarios?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";
        
        try (PrintWriter out = response.getWriter()) {
            String usuario = request.getParameter("usuario");
            String codigo = request.getParameter("codigo");
            String nombreProyecto = request.getParameter("nombre_proyecto"); // <--- NUEVO
            String accion = request.getParameter("accion"); // "check" (verificar) o "force" (forzar guardado)

            if(usuario == null || codigo == null || nombreProyecto == null) {
                out.print("{\"status\": \"error\", \"message\": \"Faltan datos\"}");
                return;
            }

            DB db = new DB();
            try {
                db.setConnection(driver, url);
                Connection con = db.getConnection();
                
                // 1. OBTENER ID DEL USUARIO
                String sqlId = "SELECT idLOGIN FROM login WHERE USERNAME = ?";
                PreparedStatement psId = con.prepareStatement(sqlId);
                psId.setString(1, usuario);
                ResultSet rsId = psId.executeQuery();
                
                int idUsuario = -1;
                if(rsId.next()) {
                    idUsuario = rsId.getInt("idLOGIN");
                } else {
                    out.print("{\"status\": \"error\", \"message\": \"Usuario no encontrado\"}");
                    db.closeConnection();
                    return;
                }

                // 2. VERIFICAR SI YA EXISTE UN PROYECTO CON ESE NOMBRE
                String sqlCheck = "SELECT id_proyecto FROM proyectos WHERE id_usuario = ? AND nombre_proyecto = ?";
                PreparedStatement psCheck = con.prepareStatement(sqlCheck);
                psCheck.setInt(1, idUsuario);
                psCheck.setString(2, nombreProyecto);
                ResultSet rsCheck = psCheck.executeQuery();

                boolean existe = rsCheck.next();
                int idProyectoExistente = existe ? rsCheck.getInt("id_proyecto") : -1;

                // Si solo estamos verificando (antes de guardar)
                if ("check".equals(accion)) {
                    if (existe) {
                        out.print("{\"status\": \"exists\", \"message\": \"El proyecto ya existe\"}");
                    } else {
                        out.print("{\"status\": \"new\", \"message\": \"Nombre disponible\"}");
                    }
                    db.closeConnection();
                    return;
                }

                // 3. GUARDAR (INSERT o UPDATE)
                int filas = 0;
                if (existe) {
                    // ACTUALIZAR (Sobrescribir)
                    String sqlUpdate = "UPDATE proyectos SET contenido = ?, fecha_guardado = NOW() WHERE id_proyecto = ?";
                    PreparedStatement psUp = con.prepareStatement(sqlUpdate);
                    psUp.setString(1, codigo);
                    psUp.setInt(2, idProyectoExistente);
                    filas = psUp.executeUpdate();
                } else {
                    // INSERTAR (Nuevo)
                    String sqlInsert = "INSERT INTO proyectos (id_usuario, nombre_proyecto, contenido) VALUES (?, ?, ?)";
                    PreparedStatement psIn = con.prepareStatement(sqlInsert);
                    psIn.setInt(1, idUsuario);
                    psIn.setString(2, nombreProyecto);
                    psIn.setString(3, codigo);
                    filas = psIn.executeUpdate();
                }

                if(filas > 0) {
                    out.print("{\"status\": \"success\", \"message\": \"Guardado exitosamente\"}");
                } else {
                    out.print("{\"status\": \"error\", \"message\": \"Error al guardar en BD\"}");
                }
                
                db.closeConnection();
                
            } catch (Exception e) {
                e.printStackTrace();
                out.print("{\"status\": \"error\", \"message\": \"" + e.toString() + "\"}");
                try { db.closeConnection(); } catch(Exception ex){}
            }
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        processRequest(request, response);
    }
}