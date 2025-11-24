-- DropForeignKey
ALTER TABLE `carrinho` DROP FOREIGN KEY `Carrinho_produtoId_fkey`;

-- DropForeignKey
ALTER TABLE `carrinho` DROP FOREIGN KEY `Carrinho_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `curtida` DROP FOREIGN KEY `Curtida_produtoId_fkey`;

-- DropForeignKey
ALTER TABLE `curtida` DROP FOREIGN KEY `Curtida_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `itempedido` DROP FOREIGN KEY `ItemPedido_pedidoId_fkey`;

-- DropForeignKey
ALTER TABLE `itempedido` DROP FOREIGN KEY `ItemPedido_produtoId_fkey`;

-- DropForeignKey
ALTER TABLE `pedido` DROP FOREIGN KEY `Pedido_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `produto` DROP FOREIGN KEY `Produto_categoriaId_fkey`;

-- AlterTable
ALTER TABLE `pedido` ADD COLUMN `metodoPagamento` VARCHAR(191) NULL,
    ADD COLUMN `observacoes` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `usuario` ADD COLUMN `resetToken` VARCHAR(191) NULL,
    ADD COLUMN `resetTokenExpira` DATETIME(3) NULL;

-- AddForeignKey
ALTER TABLE `produto` ADD CONSTRAINT `produto_categoriaId_fkey` FOREIGN KEY (`categoriaId`) REFERENCES `categoria`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `carrinho` ADD CONSTRAINT `carrinho_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `carrinho` ADD CONSTRAINT `carrinho_produtoId_fkey` FOREIGN KEY (`produtoId`) REFERENCES `produto`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `curtida` ADD CONSTRAINT `curtida_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `curtida` ADD CONSTRAINT `curtida_produtoId_fkey` FOREIGN KEY (`produtoId`) REFERENCES `produto`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pedido` ADD CONSTRAINT `pedido_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `itempedido` ADD CONSTRAINT `itempedido_pedidoId_fkey` FOREIGN KEY (`pedidoId`) REFERENCES `pedido`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `itempedido` ADD CONSTRAINT `itempedido_produtoId_fkey` FOREIGN KEY (`produtoId`) REFERENCES `produto`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- RenameIndex
ALTER TABLE `carrinho` RENAME INDEX `Carrinho_produtoId_fkey` TO `carrinho_produtoId_idx`;

-- RenameIndex
ALTER TABLE `carrinho` RENAME INDEX `Carrinho_usuarioId_fkey` TO `carrinho_usuarioId_idx`;

-- RenameIndex
ALTER TABLE `curtida` RENAME INDEX `Curtida_produtoId_fkey` TO `curtida_produtoId_idx`;

-- RenameIndex
ALTER TABLE `curtida` RENAME INDEX `Curtida_usuarioId_produtoId_key` TO `curtida_usuarioId_produtoId_key`;

-- RenameIndex
ALTER TABLE `itempedido` RENAME INDEX `ItemPedido_pedidoId_fkey` TO `itempedido_pedidoId_idx`;

-- RenameIndex
ALTER TABLE `itempedido` RENAME INDEX `ItemPedido_produtoId_fkey` TO `itempedido_produtoId_idx`;

-- RenameIndex
ALTER TABLE `pedido` RENAME INDEX `Pedido_usuarioId_fkey` TO `pedido_usuarioId_idx`;

-- RenameIndex
ALTER TABLE `usuario` RENAME INDEX `Usuario_email_key` TO `usuario_email_key`;
