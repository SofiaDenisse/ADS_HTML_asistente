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

@WebServlet(name = "LoadProjectsServlet", urlPatterns = {"/LoadProjectsServlet"})
public class LoadProjectsServlet extends HttpServlet {

    protected void processRequest(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        response.setContentType("application/json;charset=UTF-8");
        String driver = "com.mysql.cj.jdbc.Driver";
        String url = "jdbc:mysql://localhost:3306/usuarios?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";
        
        try (PrintWriter out = response.getWriter()) {
            String usuario = request.getParameter("usuario");

            if(usuario == null) {
                out.print("[]");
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
                    out.print("[]");
                    db.closeConnection();
                    return;
                }

                // 2. OBTENER PROYECTOS (Solo ID y Nombre)
                // Nota: Usamos fecha_creacion o fecha_guardado según exista, pero ordenamos por ID para asegurar
                String sqlProyectos = "SELECT id_proyecto, nombre_proyecto FROM proyectos WHERE id_usuario = ? ORDER BY id_proyecto DESC";
                PreparedStatement ps = con.prepareStatement(sqlProyectos);
                ps.setInt(1, idUsuario);
                ResultSet rs = ps.executeQuery();

                StringBuilder json = new StringBuilder("[");
                boolean first = true;
                
                while(rs.next()) {
                    if(!first) json.append(",");
                    
                    json.append("{");
                    json.append("\"id\":").append(rs.getInt("id_proyecto")).append(",");
                    json.append("\"nombre\":\"").append(rs.getString("nombre_proyecto")).append("\"");
                    // Ya no enviamos 'contenido' ni 'codigo' aquí, porque eso lo carga GetFilesServlet
                    json.append("}");
                    
                    first = false;
                }
                json.append("]");

                out.print(json.toString());
                db.closeConnection();

            } catch (Exception e) {
                e.printStackTrace();
                out.print("[]"); 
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