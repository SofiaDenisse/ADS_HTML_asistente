package Servlets;

import Util.DB;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Base64;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.Part;

@WebServlet(name = "UploadFileServlet", urlPatterns = {"/UploadFileServlet"})
// AUMENTAMOS EL LÍMITE A 50MB POR ARCHIVO (Los videos pesan más)
@MultipartConfig(fileSizeThreshold = 1024 * 1024 * 2, // 2MB
                 maxFileSize = 1024 * 1024 * 50,      // 50MB
                 maxRequestSize = 1024 * 1024 * 100)  // 100MB Total
public class UploadFileServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        response.setContentType("application/json;charset=UTF-8");
        
        try (PrintWriter out = response.getWriter()) {
            Part filePart = request.getPart("file");
            String idProyectoStr = request.getParameter("id_proyecto");
            
            if(filePart == null || idProyectoStr == null){
                out.print("{\"status\":\"error\",\"message\":\"Faltan datos\"}");
                return;
            }

            String nombreArchivo = filePart.getSubmittedFileName();
            String extension = "";
            int i = nombreArchivo.lastIndexOf('.');
            if (i > 0) { extension = nombreArchivo.substring(i+1).toLowerCase(); }
            
            int idProyecto = Integer.parseInt(idProyectoStr);

            // Convertir Archivo -> Base64
            InputStream inputStream = filePart.getInputStream();
            ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
            byte[] buffer = new byte[4096];
            int bytesRead = -1;
            while ((bytesRead = inputStream.read(buffer)) != -1) {
                outputStream.write(buffer, 0, bytesRead);
            }
            byte[] fileBytes = outputStream.toByteArray();
            String base64String = Base64.getEncoder().encodeToString(fileBytes);
            
            // --- DETECCIÓN INTELIGENTE DE TIPO MIME ---
            String mimeType = "application/octet-stream"; // Por defecto

            switch(extension) {
                // IMÁGENES
                case "png": mimeType = "image/png"; break;
                case "jpg": 
                case "jpeg": mimeType = "image/jpeg"; break;
                case "gif": mimeType = "image/gif"; break;
                case "svg": mimeType = "image/svg+xml"; break;
                // AUDIO
                case "mp3": mimeType = "audio/mpeg"; break;
                case "wav": mimeType = "audio/wav"; break;
                case "ogg": mimeType = "audio/ogg"; break;
                // VIDEO
                case "mp4": mimeType = "video/mp4"; break;
                case "webm": mimeType = "video/webm"; break;
            }
            
            // Construimos la cadena Data URI completa
            String contenidoFinal = "data:" + mimeType + ";base64," + base64String;

            // Guardar en BD (Upsert)
            DB db = new DB();
            String driver = "com.mysql.cj.jdbc.Driver";
            String url = "jdbc:mysql://localhost:3306/usuarios?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";
            
            try {
                db.setConnection(driver, url);
                Connection con = db.getConnection();
                
                PreparedStatement psCheck = con.prepareStatement("SELECT id_archivo FROM archivos WHERE id_proyecto = ? AND nombre_archivo = ?");
                psCheck.setInt(1, idProyecto);
                psCheck.setString(2, nombreArchivo);
                ResultSet rs = psCheck.executeQuery();

                if(rs.next()){
                    PreparedStatement psUp = con.prepareStatement("UPDATE archivos SET contenido = ? WHERE id_archivo = ?");
                    psUp.setString(1, contenidoFinal);
                    psUp.setInt(2, rs.getInt("id_archivo"));
                    psUp.executeUpdate();
                } else {
                    PreparedStatement psIn = con.prepareStatement("INSERT INTO archivos (id_proyecto, nombre_archivo, contenido) VALUES (?, ?, ?)");
                    psIn.setInt(1, idProyecto);
                    psIn.setString(2, nombreArchivo);
                    psIn.setString(3, contenidoFinal);
                    psIn.executeUpdate();
                }
                
                out.print("{\"status\":\"success\",\"message\":\"Archivo multimedia subido\"}");
                db.closeConnection();
                
            } catch (Exception e) {
                out.print("{\"status\":\"error\",\"message\":\"" + e.toString() + "\"}");
            }
        }
    }
}