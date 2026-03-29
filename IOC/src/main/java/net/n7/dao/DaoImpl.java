package net.n7.dao;

public class DaoImpl implements IDao{

    @java.lang.Override
    public double getDat() {
        System.out.println("Base de donnes");
        double t=12;
        return t;
    }
}
