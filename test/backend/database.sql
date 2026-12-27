CREATE DATABASE IF NOT EXISTS quan_ly_mon_hoc;
USE quan_ly_mon_hoc;

CREATE TABLE IF NOT EXISTS tai_khoan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ten_dang_nhap VARCHAR(50) NOT NULL UNIQUE,
    mat_khau VARCHAR(100) NOT NULL,
    ho_ten VARCHAR(100) NOT NULL
);

INSERT INTO tai_khoan (ten_dang_nhap, mat_khau, ho_ten) VALUES
('admin', '123456', 'QTV'),
('sinhvien', '123456', 'Svien');

CREATE TABLE IF NOT EXISTS mon_hoc (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ma_mon VARCHAR(20) NOT NULL,
    ten_mon VARCHAR(150) NOT NULL,
    so_tin_chi INT NOT NULL,
    giang_vien VARCHAR(100)
);

INSERT INTO mon_hoc (ma_mon, ten_mon, so_tin_chi, giang_vien) VALUES
('IT001', 'WEB', 3, 'A'),
('IT002', 'DB', 3, 'B'),
('IT003', 'CTDLGT', 4, 'C');
