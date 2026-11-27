create database clinica;
use clinica;



create table tutores(
id int primary key auto_increment,
nome varchar(100) not null,
cpf varchar(100) not null,
telefone varchar(100) not null
);

create table usuarios(
id int primary key auto_increment,
nome varchar(100) not null,
senha varchar(100) not null,
email varchar(100) not null
);

create table pets(
id int primary key auto_increment,
nome varchar(100) not null,
especie varchar(100) not null,
raca varchar(100) not null,
tutor int not null,
foreign key(tutor) references tutores(id)
);

create table agendamentos(
id int primary key auto_increment,
pet_id int not null,
servico varchar(100) not null,
agendamento date,
foreign key(pet_id) references pets(id)
);

insert into usuarios(nome, email, senha)
values
('Juan', 'juan@gmail.com', 123),
('Jhonatan', 'jhon@gmail.com', 123),
('Welson', 'wels@gmail.com', 123);

insert into tutores(nome, cpf, telefone)
values
('Juan', '11111111111', 44444444444),
('Jhonatan', '22222222222', 55555555555),
('Welson', '33333333333', 66666666666);

insert into pets(nome, especie, raca, tutor)
values
('Jade', 'Cachorro', 'Poodle', 1),
('Kira', 'Cachorro', 'Vira-Lata', 2),
('Cuscu', 'Gato', 'Vira-Lata', 3);

insert into agendamentos(pet_id, servico, agendamento)
values
('1', 'Tosa', 26-11-2026),
('2', 'Banho', 26-11-2026),
('3', 'Banho', 26-11-2026);

select * from usuarios;
select * from tutores;
select * from pets;
select * from agendamentos;

delete from agendamentos;
