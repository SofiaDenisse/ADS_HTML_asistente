package Servlets;
import Util.DB;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.*;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;

@WebServlet(name = "GetFilesServlet", urlPatterns = {"/GetFilesServlet"})
public class GetFilesServlet extends HttpServlet {
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("application/json;charset=UTF-8");
        String driver = "com.mysql.cj.jdbc.Driver";
        String url = "jdbc:mysql://localhost:3306/usuarios?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";
        
        try (PrintWriter out = response.getWriter()) {
            String idProyecto = request.getParameter("id_proyecto");

            DB db = new DB();
            try {
                db.setConnection(driver, url);
                Connection con = db.getConnection();

                PreparedStatement ps = con.prepareStatement("SELECT id_archivo, nombre_archivo, contenido FROM archivos WHERE id_proyecto = ? ORDER BY nombre_archivo ASC");
                ps.setInt(1, Integer.parseInt(idProyecto));
                ResultSet rs = ps.executeQuery();

                StringBuilder json = new StringBuilder("[");
                boolean first = true;
                while(rs.next()) {
                    if(!first) json.append(",");
                    String contenido = rs.getString("contenido");
                    if(contenido != null) contenido = contenido.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n").replace("\r", "");
                    else contenido = "";

                    json.append("{");
                    json.append("\"id\":").append(rs.getInt("id_archivo")).append(",");
                    json.append("\"nombre\":\"").append(rs.getString("nombre_archivo")).append("\",");
                    json.append("\"contenido\":\"").append(contenido).append("\"");
                    json.append("}");
                    first = false;
                }
                json.append("]");
                out.print(json.toString());
                db.closeConnection();
            } catch (Exception e) { out.print("[]"); }
        }
    }
}