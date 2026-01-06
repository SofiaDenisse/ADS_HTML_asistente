package Servlets;

import Util.DB;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet(name = "DeleteServlet", urlPatterns = {"/DeleteServlet"})
public class DeleteServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        response.setContentType("application/json;charset=UTF-8");
        String driver = "com.mysql.cj.jdbc.Driver";
        String url = "jdbc:mysql://localhost:3306/usuarios?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";
        
        try (PrintWriter out = response.getWriter()) {
            String type = request.getParameter("type"); // "project" o "file"
            String idStr = request.getParameter("id");

            if(type == null || idStr == null) {
                out.print("{\"status\":\"error\",\"message\":\"Datos incompletos\"}");
                return;
            }
            
            int id = Integer.parseInt(idStr);
            String sql = "";

            if("project".equals(type)){
                sql = "DELETE FROM proyectos WHERE id_proyecto = ?";
            } else if ("file".equals(type)){
                sql = "DELETE FROM archivos WHERE id_archivo = ?";
            } else {
                out.print("{\"status\":\"error\",\"message\":\"Tipo inválido\"}");
                return;
            }

            DB db = new DB();
            try {
                db.setConnection(driver, url);
                Connection con = db.getConnection();
                
                PreparedStatement ps = con.prepareStatement(sql);
                ps.setInt(1, id);
                int filas = ps.executeUpdate();

                if(filas > 0) {
                    out.print("{\"status\":\"success\"}");
                } else {
                    out.print("{\"status\":\"error\",\"message\":\"No se encontró el registro\"}");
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