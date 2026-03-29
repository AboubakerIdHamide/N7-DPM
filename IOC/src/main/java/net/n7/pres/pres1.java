package net.n7.pres;

import net.n7.dao.DaoImpl;
import net.n7.metier.MetierImpl;

public class pres1 {
    public static void main(String[] args) {
        DaoImpl d = new DaoImpl();
        MetierImpl metier = new MetierImpl(d);
//        metier.setDao(d);
        System.out.println("RES= "+metier.calcul());
    }
}
