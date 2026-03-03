Create database InsightDockDB;

use InsightDockDB;

Create table Users(
	id_User int identity(1,1) primary key,
	Username varchar(50) not null,
	email varchar(100) not null unique,
	PasswordHash varchar(200) not null,
	CreatedAt Datetime default Getdate(),
	Active bit not null default 1,
	rol_id int not null,
	constraint FK_users_rol foreign key(rol_id) references rol(id_rol)
);


Create table rol(
	id_rol int identity(1,1) primary key,
	nombre_rol varchar(50) not null,
	activo bit not null

);

create table sessions(
	sid nvarchar(255) not null primary key,
	session nvarchar(max) not null,
	expires datetime not null
);



--------------------- Usuario y permisos -------------------------

create Login InsDockUser with password = 'InsightDockPassword';

use InsightDockDB

create user InsDockUser for login InsDockUser

exec sp_addrolemember 'db_datareader', 'InsDockUser';
exec sp_addrolemember 'db_datawriter', 'InsDockUser';
exec sp_addrolemember 'db_ddladmin', 'InsDockUser';


-------------------------LOGIN---------------------------------------

CREATE PROCEDURE LogIn
    @Username VARCHAR(50)
AS
BEGIN
    SELECT 
        U.id_User,
        U.Username,
        U.email,
        U.PasswordHash, -- lo necesitás para verificar en Node
        U.Active,
        U.rol_id,
        R.nombre_rol AS RolNombre
    FROM Users U
    INNER JOIN rol R ON U.rol_id = R.id_rol
    WHERE U.Username = @Username
      AND U.Active = 1
      AND R.activo = 1;
END
GO


-----------------------------SIGNIN----------------------------

CREATE PROCEDURE SignIn
    @Username varchar(255),
    @Email varchar(100),
    @PasswordHash varchar(255)
AS
BEGIN
    DECLARE @Active bit = 1,
            @rol_id int
    
    SELECT @rol_id = id_rol
    FROM dbo.rol
    WHERE nombre_rol = 'Usuario'

    IF NOT EXISTS(SELECT 1 FROM dbo.Users WHERE email = @Email)
    BEGIN
        INSERT INTO dbo.Users(Username, email, PasswordHash, Active, rol_id)
        VALUES(@Username, @Email, @PasswordHash, @Active, @rol_id)

        SELECT 1 AS Success, 'Usuario creado correctamente' AS Message
    END
    ELSE
    BEGIN
        SELECT 0 AS Success, 'El correo ya está registrado' AS Message
    END
END
GO

insert into Users(Username, email, passwordHash, rol_id)
values('adminSalva', 'salvaradov123@gmail.com', '$2b$10$zpsshO7cOtnNU/OcDMiMI.qqALx8SardvUEmkz7MdqMYsRG9KX.Q.', 1);



create table UserFavorites (
	id_UserFavorite int primary key identity(1,1) not null,
	userId int not null,
	coinSymbol varchar(20),
	constraint FK_UserId_UserFavorites foreign key (userId) references Users(id_User)
);


create procedure AddFavorite
	@UserId int,
	@CoinSymbol varchar(20)
as
begin
	set NOCOUNT on;

	if not exists (
		select 1 from UserFavorites where userId = @UserId and coinSymbol = @CoinSymbol
	)
	begin
		insert into UserFavorites (UserId, coinSymbol)
		values(@UserId, @CoinSymbol);
	end
end;

create procedure DeleteFavorite
	@UserId int, 
	@CoinSymbol varchar(20)

as
begin
	set nocount on;

	delete from UserFavorites
	where userId = @UserId and coinSymbol = @CoinSymbol;
end;
