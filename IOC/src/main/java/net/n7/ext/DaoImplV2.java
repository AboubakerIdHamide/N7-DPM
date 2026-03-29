package net.n7.ext;

import net.n7.dao.IDao;

public class DaoImplV2 implements IDao {
    @Override
    public double getData() {
        System.out.println("IOT");
        double t =37;
        return t;
    }
}