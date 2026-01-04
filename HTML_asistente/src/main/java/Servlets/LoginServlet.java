package Servlets;

import Util.DB;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.ResultSet;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;

@WebServlet(name = "LoginServlet", urlPatterns = {"/Login"})
public class LoginServlet extends HttpServlet {

    private static final String DB_URL =
        "jdbc:mysql://localhost:3307/usuarios?useSSL=false&serverTimezone=UTC";
    private static final String DB_DRIVER =
        "com.mysql.cj.jdbc.Driver";

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        String user = request.getParameter("User");
        String password = request.getParameter("password");

        DB db = new DB();
        String jsonResponse;

        try {
            db.setConnection(DB_DRIVER, DB_URL);

            String sql = String.format(
                "SELECT TIPOUSUARIO FROM login WHERE USERNAME='%s' AND PASSWORD='%s'",
                user, password
            );

            ResultSet rs = db.executeQuery(sql);

            if (rs.next()) {
                String tipo = rs.getString("TIPOUSUARIO");
                jsonResponse = "{\"status\":\"yes\",\"tipo\":\"" + tipo + "\"}";
            } else {
                jsonResponse = "{\"status\":\"no\"}";
            }

        } catch (Exception e) {
            jsonResponse = "{\"status\":\"error\",\"message\":\"" + e.getMessage() + "\"}";
        } finally {
            try { db.closeConnection(); } catch (Exception ex) {}
        }

        out.print(jsonResponse);
        out.flush();
    }
}
