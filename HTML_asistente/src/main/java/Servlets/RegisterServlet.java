package Servlets;

import Util.DB;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.ResultSet;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;

@WebServlet(name = "RegisterServlet", urlPatterns = {"/Register"})
public class RegisterServlet extends HttpServlet {

    private static final String DB_URL =
        "jdbc:mysql://localhost:3306/usuarios?useSSL=false&serverTimezone=UTC";
    private static final String DB_DRIVER =
        "com.mysql.cj.jdbc.Driver";

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        String username = request.getParameter("username");
        String email = request.getParameter("email");
        String password = request.getParameter("password");

        DB db = new DB();
        String jsonResponse;

        try {
            db.setConnection(DB_DRIVER, DB_URL);

            // 🔍 1. Verificar duplicados
            String checkSql = String.format(
                "SELECT idLOGIN FROM login WHERE USERNAME='%s' OR EMAIL='%s'",
                username, email
            );

            ResultSet rs = db.executeQuery(checkSql);

            if (rs.next()) {
                // ❌ Usuario o email ya existe
                jsonResponse = "{\"status\":\"duplicate\"}";
            } else {

                // ✅ Insertar nuevo usuario
                String insertSql = String.format(
                    "INSERT INTO login (USERNAME, EMAIL, PASSWORD, TIPOUSUARIO) " +
                    "VALUES ('%s','%s','%s','usuario')",
                    username, email, password
                );

                int rows = db.executeUpdate(insertSql);

                if (rows > 0) {
                    jsonResponse = "{\"status\":\"ok\"}";
                } else {
                    jsonResponse = "{\"status\":\"error\"}";
                }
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
