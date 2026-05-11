"use client"

import React, { useState } from 'react';
import { Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';

const experiments = [
  {
    id: 1,
    title: "Experiment 1: Applet window such as KeyPressed, KeyReleased",
    code: `import java.awt.*;
import java.applet.*;
import java.awt.event.*;

public class KeyEventDemo extends Applet implements KeyListener {
    String msg = "";

    public void init() {
        addKeyListener(this);
        setFocusable(true);
        requestFocus();
    }

    public void keyPressed(KeyEvent k)  { msg = "Pressed: "  + k.getKeyChar(); repaint(); }
    public void keyReleased(KeyEvent k) { msg = "Released: " + k.getKeyChar(); repaint(); }
    public void keyTyped(KeyEvent k)    { msg = "Typed: "    + k.getKeyChar(); repaint(); }

    public void paint(Graphics g) { g.drawString(msg, 10, 20); }
}
 `
  },
  {
    id: 2,
    title: "Experiment 2MouseClicked, mouseEntered() and mouseExited() events",
    code: `import java.awt.*;
import java.awt.event.*;

public class MouseListenerExample extends Frame implements MouseListener {
    Label l = new Label();

    MouseListenerExample() {
        addMouseListener(this);
        l.setBounds(20, 50, 120, 20);
        add(l);
        setSize(300, 300);
        setLayout(null);
        setVisible(true);
    }

    public void mouseClicked(MouseEvent e)  { l.setText("Mouse Clicked"); }
    public void mouseEntered(MouseEvent e)  { l.setText("Mouse Entered"); }
    public void mouseExited(MouseEvent e)   { l.setText("Mouse Exited"); setVisible(false); }
    public void mousePressed(MouseEvent e)  { l.setText("Mouse Pressed"); }
    public void mouseReleased(MouseEvent e) { l.setText("Mouse Released"); }

    public static void main(String[] args) { new MouseListenerExample(); }
}
`
  },
  {
    id: 3,
    title: "Experiment 3: Swing Report Card Application",
    code: `import java.awt.event.*;
import javax.swing.*;

public class ReportCard extends JFrame {
    JTextField tname = new JTextField(15);
    JTextField tMath = new JTextField(5);
    JTextField tScience = new JTextField(5);
    JTextField tEnglish = new JTextField(5);
    JButton bsubmit = new JButton("Submit");

    public ReportCard() {
        JPanel jp = new JPanel();
        jp.add(new JLabel("Enter Name"));    jp.add(tname);
        jp.add(new JLabel("Math Marks"));    jp.add(tMath);
        jp.add(new JLabel("Science Marks")); jp.add(tScience);
        jp.add(new JLabel("English Marks")); jp.add(tEnglish);
        jp.add(bsubmit);
        add(jp);

        bsubmit.addActionListener(new ActionListener() {
            public void actionPerformed(ActionEvent e) {
                String val = tname.getText();
                int sub1 = Integer.parseInt(tMath.getText());
                int sub2 = Integer.parseInt(tScience.getText());
                int sub3 = Integer.parseInt(tEnglish.getText());
                int sum = sub1 + sub2 + sub3;
                float avg = sum / 3f;

                JPanel jip = new JPanel();
                jip.add(new JLabel("Welcome " + val));
                jip.add(new JLabel("Average: " + avg));

                JFrame inf = new JFrame("Result");
                inf.add(jip);
                inf.setSize(250, 100);
                inf.setVisible(true);
            }
        });
    }

    public static void main(String[] args) {
        ReportCard rc = new ReportCard();
        rc.setSize(300, 200);
        rc.setVisible(true);
    }
}
`
  },
  {
    id: 4,
    title: "Experiment 4A: JDBC MySQL Connectivity",
    code: `import java.sql.*;

class DatabaseClass {
    public static void main(String[] args) {
        try {
            // Load driver and connect
            Class.forName("com.mysql.cj.jdbc.Driver");
            Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/student", "root", "1234");

            // Execute query
            Statement stmt = con.createStatement();
            ResultSet rs = stmt.executeQuery("SELECT * FROM studentinfo");

            // Display results
            while (rs.next()) {
                System.out.println(
                    rs.getInt(1) + " " +
                    rs.getString(2) + " " +
                    rs.getString(3) + " " +
                    rs.getString(4));
            }

            con.close();
        } catch (Exception e) {
            System.out.println("Error: " + e);
        }
    }
}

`
  },
   {
    id: 5,
    title: "Experiment 4B:  Advanced JDBC Operations Connection.java ",
    code: `import java.sql.*; 
public class connection { 
    Connection con = null; 
    public static Connection connectDB() { 
try { 
         Class.forName("com.mysql.cj.jdbc.Driver"); 
            Connection con = 
DriverManager.getConnection( 
"jdbc:mysql://localhost:3306/college", 
"root","1234"); 
            return con; 
        } catch (SQLException | 
ClassNotFoundException e) { 
            System.out.println(e); 
            return null; } }}
`
  },
   {
    id: 6,
    title: "Experiment 5A: String Palindrome Checker ",
    code: `class Main{ 
    public static void main(String[] args){ 
String str="Radar",reverseStr=""; 
        int strLength=str.length(); 
for(int i=(strLength-1);i>=0;--i){ 
reverseStr=reverseStr+str.charAt(i); 
        }   
if(str.toLowerCase().equals(reverseStr.toLowerCa
se())){ 
            System.out.println(str+" is a Palindrome 
String."); 
}else{ 
            System.out.println(str+" is not a 
Palindrome String.");}}} 
`
  },
   {
    id: 7,
    title: "Experiment 5B: Number Palindrome Checker ",
    code: `class Main{ 
    public static void main(String[] args){ 
        int num=3553,reversedNum=0,remainder; 
        int originalNum=num; 
        while(num!=0){ 
remainder=num%10; 
 reversedNum=reversedNum*10+remainder; 
            num/=10;} 
        if(originalNum==reversedNum){ 
            System.out.println(originalNum+" is 
Palindrome."); 
}else{ 
            System.out.println(originalNum+" is not 
Palindrome.");}}}` 
  },
   {
    id: 8,
    title: "Experiment 6: InetAddress Network Demo",
    code: `import java.net.*;

public class InetDemo {
    public static void main(String[] args) {
        try {
            InetAddress ip = InetAddress.getByName("www.hp.com");
            System.out.println("Host Name: " + ip.getHostName());
            System.out.println("IP Address: " + ip.getHostAddress());
        } catch (Exception e) {
            System.out.println("Error: " + e);
        }
    }
}
`
  },
   {
    id: 9,
    title: "Experiment 7: JDBC Employee Database databaseApplication.java",
    code:`import java.sql.*;

public class DatabaseApplication {
    public static void main(String[] args) throws ClassNotFoundException, SQLException {
        String QUERY = "SELECT * FROM employee_details";
        Class.forName("com.mysql.cj.jdbc.Driver");

        try (Connection conn = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/employee", "root", "1234");
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(QUERY)) {

            while (rs.next()) {
                int empNumber   = rs.getInt("empNumber");
                String lastName = rs.getString("lastName");
                String firstName= rs.getString("firstName");
                String email    = rs.getString("email");
                String deptNum  = rs.getString("deptNum");
                String salary   = rs.getString("salary");

                System.out.println(empNumber + "," + lastName + "," + firstName + "," +
                                   email + "," + deptNum + "," + salary);
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}
`
  },
  {
    id: 10,
    title: "Experiment 8:RMI - Remote Method Invocation",
    code: `
import java.sql.*;
import java.util.Scanner;

public class Exp8_JDBC_CURD {
	
	public static void main(String[] args) {
		
		Scanner sc = new Scanner(System.in);
		
		String url = "jdbc:mysql://localhost:3306/jdbcdb";
		String usr = "root";
		String psw = "";
		
		int rn = 0;
		String fn = "";
		String ln = "";
		char ctn = 'N';
		int ch = 0;
		
		String create = "";
		String read = "";
		String update = "";
		String delete = "";
		
		try {
			
			Class.forName("com.mysql.jdbc.Driver");
			Connection con = DriverManager.getConnection(url, usr, psw);
			Statement stmt = con.createStatement();
			PreparedStatement pstmt = null;
			ResultSet rs;
			
			do {
				
				System.out.println("Select CRUD Operation :");
				System.out.println(" 1. Create \n 2. Read \n 3. Update \n 4. Delete ");
				System.out.println("Enter your choice: ");
				ch = sc.nextInt();
				
				switch(ch) {
					case 1: 
						System.out.println("Enter Roll No.: ");
						rn = sc.nextInt();
						System.out.println("Enter First Name: ");
						fn = sc.next();
						System.out.println("Enter Last Name: ");
						ln = sc.next();
						
						create = "insert into classdata values(?, ?, ?)";
						pstmt = con.prepareStatement(create);
						pstmt.setInt(1, rn);
						pstmt.setString(2, fn);
						pstmt.setString(3, ln);
						pstmt.execute();
						
						System.out.println("Data Inserted Successfully");		
						break;
						
					case 2: 
						read = "select * from classdata";
						pstmt = con.prepareStatement(read);
						rs = pstmt.executeQuery(read);
						
						System.out.println("Roll No. " + "First Name   " + "Last Name ");
						while(rs.next()){
							System.out.println("  " + rs.getInt("rollno") + "       " + rs.getString("first_name") + "        " + rs.getString("last_name"));
						}
						break;
						
					case 3:
						System.out.println("Enter first name of student whose roll no is to update: ");
						fn = sc.next();
						
						System.out.println("Enter correct roll no.: ");
						rn = sc.nextInt();
						
						update = "UPDATE classdata SET RollNo = ? WHERE first_name = ?";
						pstmt = con.prepareStatement(update);
						pstmt.setInt(1, rn);
						pstmt.setString(2, fn);
						pstmt.execute();
						
						System.out.println("Data Updated Successfully");		
						break;
						
					case 4:
						System.out.println("Enter roll no of student to delete record: ");
						rn = sc.nextInt();
						
						delete = "DELETE FROM classdata WHERE RollNo=" + rn;
						pstmt = con.prepareStatement(delete);
						pstmt.execute();
						
						System.out.println("Data Deleted Successfully");		
						break;
						
					default :
						System.out.println("Choice Not Matched...!");
				}
				System.out.println("Do you want to continue : Y/N");
				ctn = sc.next().charAt(0);
				
			}while(Character.toUpperCase(ctn)=='Y');
			
			con.close();
			System.out.println("Program Terminated...!");
			
		} catch (SQLException e) {
			e.printStackTrace();
		} catch (ClassNotFoundException e) {
			e.printStackTrace();
		}
	}
}
 `
  },
//   {
//     id: 11,
//     title: "Experiment 9: ADC",
//     code: `

// #include<stdio.h>
// #include<p18f4550.h>
// #define RS LATCbits.LATC0
// #define E LATCbits.LATC1
// #define LCDPORT LATB

// void delay()
// {
//     unsigned int i;
//     for(i=0;i<30000;i++)
//     {
//     }
// }
// void sendCommand(unsigned char command)
// {
//     LCDPORT=command;
//     delay();
//     RS=0;
//     delay();
//     E=1;
//     delay();
//     E=0;
//     delay();
// }
// void sendData(unsigned char data)
// {
//     LCDPORT=data;
//     delay();
//     RS=1;
//     delay();
//     E=1;
//     delay();
//     E=0;
//     delay();
// }
// void InitLCD(void)
// {
//     sendCommand(0x38);
//     sendCommand(0x01);
//     sendCommand(0x0F);
//     sendCommand(0x06);
// }

// void ADCInit()
// {
//     TRISEbits.RE2 = 1;
// ADCON0 = 0b00011101;
//     ADCON1 = 0b00000111;
//     ADCON2 = 0b10101110;
// }

// unsigned short Read_ADC()
// {
//     GODONE = 1;
//     while(GODONE == 1 );
//     return ADRES;
// }

// void DisplayResult(unsigned short ADCVal)
// {
//     unsigned char i,text[16];
//     unsigned short tempv;
//     tempv = ADCVal;

//     ADCVal = (5500/1024)*tempv;
//     sprintf(text,"%04dmv",ADCVal);
//     sendCommand(0x80);
//     for(i=0;i<6;i++)
//     {
//        sendData(text[i]);
//     }

//     sendCommand(0xC0);
//     for(i=0;i<10;i++)
//     {
//         if(tempv & 0x200)
//         {
//             sendData('1');
//         }
//         else
//         {
//             sendData('0');
//         }
//         tempv=tempv<<1;
//     }
// }

// void main()
// {
//     unsigned short Ch_result;

//     TRISB = 0x00;
//     TRISCbits.RC0 = 0;
//     TRISCbits.RC1 = 0;
//     ADCInit();
//     InitLCD();

//     while(1)
//     {
//         Ch_result = Read_ADC();
//         DisplayResult(Ch_result);
//         delay();
//         delay();
//     }
// }
// `
//   },
//   {
//     id: 12,
//     title: "Experiment 10: Graphical Class",
//     code: `import java.awt.*;

// public class ShapesDemo extends Frame {

//     // Constructor
//     ShapesDemo() {
//         setTitle("Graphics Demo");
//         setSize(500, 400);
//         setVisible(true);
//     }

//     // Draw shapes
//     public void paint(Graphics g) {

//         // Draw Rectangle
//         g.drawRect(50, 80, 150, 80);

//         // Draw Oval
//         g.drawOval(250, 80, 150, 80);

//         // Draw Line
//         g.drawLine(50, 200, 400, 200);

//         // Draw Text
//         g.drawString("Shapes using Graphics Class", 120, 250);
//     }

//     public static void main(String[] args) {
//         new ShapesDemo();
//     }
// }
// `
//   },
  
//   {
//     id: 13,
//     title: "Experiment 11: One File to Another File",
//     code: `import java.io.*;

// public class FileCopy {
//     public static void main(String[] args) {
//         // Source file and destination file
//         String source = "input.txt";
//         String destination = "output.txt";

//         try {
//             // For reading
//             BufferedReader br = new BufferedReader(new FileReader(source));
//             // For writing
//             BufferedWriter bw = new BufferedWriter(new FileWriter(destination));

//             String line;

//             // Read line by line and write
//             while ((line = br.readLine()) != null) {
//                 bw.write(line);
//                 bw.newLine();   // Add new line
//             }

//             // Close files
//             br.close();
//             bw.close();

//             System.out.println("Data copied successfully!");

//         } catch (IOException e) {
//             System.out.println("Error occurred: " + e.getMessage());
//         }
//     }
// }
// `
//   },
//   {
//     id: 14,
//     title: "Experiment 12: Threading",
//     code: `class Table {
//     synchronized void print(int n) {
//         for (int i = 1; i <= 5; i++) {
//             System.out.println(n * i);
//             try { Thread.sleep(300); } catch (Exception e) {}
//         }
//     }
// }

// public class SyncDemo {
//     public static void main(String[] args) {
//         Table t = new Table();
//         new Thread(() -> t.print(5)).start();
//         new Thread(() -> t.print(10)).start();
//     }
// }`
//   }
 ];

export default function PracticalsApp() {
  const [copiedId, setCopiedId] = useState(null);
  const [openId, setOpenId] = useState(null);

  const copyCode = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleCode = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Programming Practicals</h1>
        
        <div className="space-y-3">
          {experiments.map((exp) => (
            <div key={exp.id} className="bg-white border border-gray-200 rounded">
              <div className="flex justify-between items-center p-4">
                <h2 className="text-base font-semibold text-gray-700">{exp.title}</h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => copyCode(exp.code, exp.id)}
                    className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                  >
                    {copiedId === exp.id ? (
                      <>
                        <Check size={14} />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        Copy
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => toggleCode(exp.id)}
                    className="p-1 hover:bg-gray-100 rounded"
                  >
                    {openId === exp.id ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </button>
                </div>
              </div>
              
              {openId === exp.id && (
                <div className="px-4 pb-4">
                  <pre className="bg-gray-100 p-3 rounded overflow-x-auto text-sm">
                    <code>{exp.code}</code>
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}