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

@WebServlet(name = "UpdateProfileServlet", urlPatterns = {"/UpdateProfileServlet"})
public class UpdateProfileServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        response.setContentType("application/json;charset=UTF-8");
        
        try (PrintWriter out = response.getWriter()) {
            String currentName = request.getParameter("usuario_actual");
            String oldPass = request.getParameter("old_pass");
            String newName = request.getParameter("new_user");
            String newPass = request.getParameter("new_pass"); // Puede venir vacío si no quiere cambiarla

            if(currentName == null || oldPass == null || newName == null) {
                out.print("{\"status\":\"error\",\"message\":\"Datos incompletos\"}");
                return;
            }

            DB db = new DB();
            String driver = "com.mysql.cj.jdbc.Driver";
            String url = "jdbc:mysql://localhost:3306/usuarios?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";
            
            try {
                db.setConnection(driver, url);
                Connection con = db.getConnection();

                // 1. VERIFICAR CREDENCIALES ACTUALES
                // Buscamos si el usuario y la contraseña coinciden
                String sqlCheck = "SELECT idLOGIN, PASSWORD FROM login WHERE USERNAME = ? AND PASSWORD = ?";
                PreparedStatement psCheck = con.prepareStatement(sqlCheck);
                psCheck.setString(1, currentName);
                psCheck.setString(2, oldPass);
                ResultSet rs = psCheck.executeQuery();

                if(rs.next()) {
                    int idUsuario = rs.getInt("idLOGIN");
                    
                    // 2. PREPARAR ACTUALIZACIÓN
                    // Si newPass está vacío, mantenemos la contraseña vieja
                    String passFinal = (newPass != null && !newPass.trim().isEmpty()) ? newPass : oldPass;
                    
                    // 3. ACTUALIZAR
                    String sqlUpdate = "UPDATE login SET USERNAME = ?, PASSWORD = ? WHERE idLOGIN = ?";
                    PreparedStatement psUp = con.prepareStatement(sqlUpdate);
                    psUp.setString(1, newName);
                    psUp.setString(2, passFinal);
                    psUp.setInt(3, idUsuario);
                    
                    try {
                        psUp.executeUpdate();
                        out.print("{\"status\":\"success\",\"message\":\"Perfil actualizado\"}");
                    } catch (Exception ex) {
                        // Capturar error si el NUEVO nombre de usuario ya existe
                        if(ex.toString().contains("Duplicate")) {
                            out.print("{\"status\":\"error\",\"message\":\"Ese nombre de usuario ya está ocupado.\"}");
                        } else {
                            throw ex;
                        }
                    }

                } else {
                    out.print("{\"status\":\"error\",\"message\":\"La contraseña actual es incorrecta.\"}");
                }

                db.closeConnection();
            } catch (Exception e) {
                e.printStackTrace();
                out.print("{\"status\":\"error\",\"message\":\"" + e.toString() + "\"}");
                try { db.closeConnection(); } catch(Exception ex){}
            }
        }
    }
}