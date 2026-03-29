package net.n7.pres;


import net.n7.dao.IDao;
import net.n7.metier.IMetier;

import java.io.File;
import java.util.Scanner;

public class pres2 {
    public static void main(String[] args) throws Exception {
        Scanner scanner=new Scanner(new File("config.txt"));
        String daoClassName = scanner.nextLine();
        Class cDao = Class.forName(daoClassName);
        IDao d =(IDao) cDao.getConstructor().newInstance();

        String metierClassName = scanner.nextLine();
        Class cMetier = Class.forName(metierClassName);
        IMetier metier = (IMetier) cMetier.getConstructor(IDao.class)
                .newInstance(d);
        System.out.println("RES =====> "+metier.calcul());
    }
}
