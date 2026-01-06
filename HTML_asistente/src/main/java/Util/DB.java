package Util;

import java.io.*;
import java.sql.*;

public class DB implements java.io.Serializable
{
    // Credenciales de la base de datos (se usan en setConnection)
    // Nota: Estas credenciales están codificadas en el código, pero el uso de 'root' y '1234' es lo que tienes.
    
    private String url;
    private String driver;
    private transient Connection con; // transient para que no se serialice
    private Statement stmtquery;
    private Statement stmtupdate;
    private ResultSet rs;

    public void setConnection(String driver,String url)
    throws IOException,java.sql.SQLException
    {
        try
        {
            Class.forName(driver);
            // Usamos las credenciales 'root' y '1234' que están en tu código original
            con = DriverManager.getConnection(url, "root", "1234"); 
            this.url=	url;
            this.driver=driver;
        }
        catch(ClassNotFoundException e)
        {
            throw new IOException(e.getMessage());
        }
        catch(java.sql.SQLException e)
        {
            throw e;
        }
    }

    public void closeConnection()
    throws java.sql.SQLException
    {
        // Cierra los recursos en orden inverso al que se abrieron
        if(rs!=null) rs.close(); 
        if(stmtupdate!=null) stmtupdate.close();
        if(stmtquery!=null) stmtquery.close();
        if(con!=null) con.close();
        
        url=driver=null;
        rs=null;
        stmtupdate=stmtquery= null;
    }
    
    // ... (Tu código executeUpdate existente) ...
    public int executeUpdate(String sql)
    throws java.sql.SQLException
    {
        // ... (Tu código executeUpdate) ...
        if(con==null) throw new SQLException("No ha configurado correctamente la conexion Source:Bean handledb");
        stmtupdate = null;
        int affecrows=0;
        try
        {
            stmtupdate=con.createStatement();
            affecrows=stmtupdate.executeUpdate(sql);
        }
        finally
        {
            if(stmtupdate != null) stmtupdate.close();
        }
        return affecrows;
    }


    // ... (Tu código executeQuery existente) ...
    public ResultSet executeQuery(String sql)
    throws java.sql.SQLException
    {
        if(con==null)
        throw new SQLException("No ha configurado correctamente la conexion Source:Bean handledb");

        // Cerramos el ResultSet anterior si existe
        if(rs != null) rs.close(); 
        // No cerramos el Statement aquí, ya que el ResultSet debe ser devuelto al llamador
        
        stmtquery = null;
        rs=null;

        try
        {
            stmtquery=con.createStatement();
            rs=stmtquery.executeQuery(sql);
        }
        finally
        {
            // Nota: Aquí se mantiene el Statement abierto para que el ResultSet funcione.
        }
        return rs;
    }
    
    // ... (Tu código getUrl y getDriver) ...
    public String getUrl() { return url; }
    public String getDriver() { return driver; }

    // AGREGAR ESTO AL FINAL DE DB.java
    // Necesario para poder usar PreparedStatement en el SaveServlet
    public Connection getConnection() {
        return con;
    }
}
