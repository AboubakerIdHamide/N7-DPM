package net.n7.dao;

public class DaoImpl implements IDao{

    @Override
    public double getData() {
        System.out.println("Base de donnes");
        double t=12;
        return t;
    }
}
